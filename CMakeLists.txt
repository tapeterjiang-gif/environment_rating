cmake_minimum_required(VERSION 3.16)

set(rating_modules
    air_period_rating
    air_quality_rating
    thermal_comfort
    sound_light_rating
    environment_color
    outdoor_temperature_rating
    outdoor_humidity_rating
    outdoor_pressure_rating
    uv_index_rating
    outdoor_index_rating
)

# ESP-IDF builds the algorithms only. Localized text is an optional library.
if(ESP_PLATFORM)
    set(rating_sources "")
    foreach(module IN LISTS rating_modules)
        list(APPEND rating_sources "c/${module}.c")
    endforeach()
    idf_component_register(SRCS ${rating_sources} INCLUDE_DIRS "c")
    target_compile_features(${COMPONENT_LIB} PRIVATE c_std_99)
    return()
endif()

project(environment_rating LANGUAGES C)
include(CTest)
set(CMAKE_C_STANDARD 99)
set(CMAKE_C_STANDARD_REQUIRED YES)
set(CMAKE_C_EXTENSIONS NO)

set(rating_libraries ${rating_modules} environment_text)
foreach(module IN LISTS rating_libraries)
    add_library(${module} STATIC c/${module}.c)
    target_include_directories(${module} PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}/c")
    if(UNIX AND NOT module MATCHES "^environment_(color|text)$")
        target_link_libraries(${module} PUBLIC m)
    endif()

    if(module STREQUAL "air_period_rating")
        target_link_libraries(air_period_rating PUBLIC air_quality_rating)
    endif()

    if(BUILD_TESTING)
        add_executable(test_${module} tests/test_${module}.c)
        target_link_libraries(test_${module} PRIVATE ${module})
        # Preserve the original CTest name for air_quality_rating.
        if(module STREQUAL "air_quality_rating")
            add_test(NAME rating COMMAND test_${module})
        else()
            add_test(NAME ${module} COMMAND test_${module})
        endif()
    endif()
endforeach()

if(BUILD_TESTING)
    enable_language(CXX)
    add_executable(test_cpp_link tests/test_cpp_link.cpp)
    target_link_libraries(test_cpp_link PRIVATE ${rating_libraries})
    set_target_properties(test_cpp_link PROPERTIES CXX_STANDARD 11 CXX_STANDARD_REQUIRED YES CXX_EXTENSIONS NO)
    add_test(NAME cpp_link COMMAND test_cpp_link)
endif()
