import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const webDirectory = resolve(scriptDirectory, "..");
const projectDirectory = resolve(webDirectory, "..");
const outputDirectory = join(webDirectory, "dist");
const temporaryDirectory = join(webDirectory, ".wasm-build");
const outputFile = join(temporaryDirectory, "environment-rating-wasm.mjs");
const iconSourceDirectory = join(projectDirectory, "assets", "icons", "material");
const iconOutputDirectory = join(outputDirectory, "icons");
const compiler = process.env.EMCC || "emcc";
// Warn before overwriting the checked-in release with a different toolchain.
const { emscriptenVersion } = JSON.parse(readFileSync(join(webDirectory, "package.json"), "utf8")).config;
const version = spawnSync(compiler, ["--version"], { encoding: "utf8" }).stdout?.split("\n")[0];
if (version && !version.split(/\s+/).includes(emscriptenVersion)) {
  console.warn(`Web releases use Emscripten ${emscriptenVersion}. Found ${version}. Build output may differ from CI.`);
}
const iconFiles = readdirSync(iconSourceDirectory).filter(file => file.endsWith(".svg"));
iconFiles.push("LICENSE");

const exportedFunctions = [
  "_malloc",
  "_free",
  "_air_pm_period_value",
  "_air_hcho_period_value",
  "_air_rate_voc",
  "_air_level_voc",
  "_env_color_voc",
  "_air_level_co2",
  "_air_level_pm25",
  "_air_level_pm10",
  "_air_level_hcho",
  "_air_level_o3_eea",
  "_air_level_o3_hj",
  "_air_level_o3_epa",
  "_air_level_co_hj",
  "_air_level_co_epa",
  "_air_rate_co2",
  "_air_rate_pm25",
  "_air_rate_pm10",
  "_air_rate_hcho",
  "_air_rate_o3_eea",
  "_air_rate_o3_hj",
  "_air_rate_o3_epa",
  "_air_rate_co_hj",
  "_air_rate_co_epa",
  "_air_rate_no2_eea",
  "_air_rate_no2_hj_hourly",
  "_air_rate_no2_hj_daily",
  "_air_rate_no2_epa",
  "_air_rate_so2_eea",
  "_air_rate_so2_hj_hourly",
  "_air_rate_so2_hj_daily",
  "_air_rate_so2_epa",
  "_outdoor_temperature_rate",
  "_env_color_outdoor_temperature",
  "_outdoor_pressure_rate",
  "_env_color_outdoor_pressure",
  "_outdoor_humidity_rate",
  "_env_color_outdoor_humidity",
  "_uv_index_rate",
  "_outdoor_index_rate",
  "_air_rate_all",
  "_thermal_rate_humidity",
  "_thermal_pmv",
  "_thermal_ppd",
  "_thermal_rate",
  "_noise_rate",
  "_illuminance_rate",
  "_env_color_parameter",
  "_env_color_air",
  "_env_color_index",
  "_env_color_thermal",
  "_env_color_humidity",
  "_env_color_noise",
  "_env_color_illuminance"
];

rmSync(temporaryDirectory, { recursive: true, force: true });
mkdirSync(temporaryDirectory, { recursive: true });

const args = [
  join(projectDirectory, "c", "air_quality_rating.c"),
  join(projectDirectory, "c", "air_period_rating.c"),
  join(projectDirectory, "c", "thermal_comfort.c"),
  join(projectDirectory, "c", "sound_light_rating.c"),
  join(projectDirectory, "c", "environment_color.c"),
  join(projectDirectory, "c", "outdoor_temperature_rating.c"),
  join(projectDirectory, "c", "outdoor_pressure_rating.c"),
  join(projectDirectory, "c", "outdoor_humidity_rating.c"),
  join(projectDirectory, "c", "uv_index_rating.c"),
  join(projectDirectory, "c", "outdoor_index_rating.c"),
  "-O3",
  "-flto",
  "-std=c99",
  "-sSTRICT=1",
  "-sWASM=1",
  "-sMODULARIZE=1",
  "-sEXPORT_ES6=1",
  "-sENVIRONMENT=web,worker,node",
  "-sFILESYSTEM=0",
  "-sALLOW_MEMORY_GROWTH=0",
  "-sASSERTIONS=0",
  `-sEXPORTED_FUNCTIONS=${JSON.stringify(exportedFunctions)}`,
  "-sEXPORTED_RUNTIME_METHODS=['HEAPF64']",
  "-sINCOMING_MODULE_JS_API=['locateFile','wasmBinary']",
  "-o",
  outputFile
];

const result = spawnSync(compiler, args, {
  cwd: projectDirectory,
  stdio: "inherit"
});

if (result.error) {
  rmSync(temporaryDirectory, { recursive: true, force: true });
  console.error(`Unable to run ${compiler}: ${result.error.message}`);
  console.error("Install Emscripten or set EMCC to the emcc executable.");
  process.exit(1);
}

if (result.status !== 0) {
  rmSync(temporaryDirectory, { recursive: true, force: true });
  process.exit(result.status ?? 1);
}

// Keep the previous package intact if compilation fails.
mkdirSync(outputDirectory, { recursive: true });
rmSync(iconOutputDirectory, { recursive: true, force: true });
mkdirSync(iconOutputDirectory, { recursive: true });
for (const file of iconFiles) {
  copyFileSync(join(iconSourceDirectory, file), join(iconOutputDirectory, file));
}
mkdirSync(join(iconOutputDirectory, "custom"), { recursive: true });
for (const icon of ["aqi.svg", "pressure.svg"]) {
  copyFileSync(join(projectDirectory, "assets", "icons", "custom", icon), join(iconOutputDirectory, "custom", icon));
}
copyFileSync(join(projectDirectory, "LICENSE-SCOPE.md"), join(outputDirectory, "LICENSE-SCOPE.md"));
copyFileSync(outputFile, join(outputDirectory, "environment-rating-wasm.mjs"));
copyFileSync(
  join(temporaryDirectory, "environment-rating-wasm.wasm"),
  join(outputDirectory, "environment-rating-wasm.wasm")
);
rmSync(temporaryDirectory, { recursive: true, force: true });
