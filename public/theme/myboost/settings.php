<?php
defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {

    // Tabs container.
    $settings = new theme_boost_admin_settingspage_tabs(
        'themesettingmyboost',
        get_string('configtitle', 'theme_myboost')
    );

    // ========== GENERAL SETTINGS ==========
    $page = new admin_settingpage(
        'theme_myboost_general',
        get_string('generalsettings', 'theme_myboost')
    );

    // Unaddable blocks.
    $default = 'navigation,settings,course_list';
    $page->add(new admin_setting_configtext(
        'theme_myboost/unaddableblocks',
        get_string('unaddableblocks', 'theme_myboost'),
        get_string('unaddableblocks_desc', 'theme_myboost'),
        $default,
        PARAM_TEXT
    ));

    // Preset.
    $context = context_system::instance();
    $fs = get_file_storage();
    $files = $fs->get_area_files(
        $context->id,
        'theme_myboost',
        'preset',
        0,
        'itemid, filepath, filename',
        false
    );

    $choices = [];
    foreach ($files as $file) {
        $choices[$file->get_filename()] = $file->get_filename();
    }

    $choices['default.scss'] = 'default.scss';
    $choices['plain.scss']   = 'plain.scss';

    $preset = new admin_setting_configthemepreset(
        'theme_myboost/preset',
        get_string('preset', 'theme_myboost'),
        get_string('preset_desc', 'theme_myboost'),
        'default.scss',
        $choices,
        'myboost'
    );
    $preset->set_updatedcallback('theme_reset_all_caches');
    $page->add($preset);

    // Preset files.
    $presetfiles = new admin_setting_configstoredfile(
        'theme_myboost/presetfiles',
        get_string('presetfiles', 'theme_myboost'),
        get_string('presetfiles_desc', 'theme_myboost'),
        'preset',
        0,
        ['maxfiles' => 20, 'accepted_types' => ['.scss']]
    );
    $page->add($presetfiles);

    // Background image.
    $bg = new admin_setting_configstoredfile(
        'theme_myboost/backgroundimage',
        get_string('backgroundimage', 'theme_myboost'),
        get_string('backgroundimage_desc', 'theme_myboost'),
        'backgroundimage'
    );
    $bg->set_updatedcallback('theme_reset_all_caches');
    $page->add($bg);

    // Login background image.
    $loginbg = new admin_setting_configstoredfile(
        'theme_myboost/loginbackgroundimage',
        get_string('loginbackgroundimage', 'theme_myboost'),
        get_string('loginbackgroundimage_desc', 'theme_myboost'),
        'loginbackgroundimage'
    );
    $loginbg->set_updatedcallback('theme_reset_all_caches');
    $page->add($loginbg);

    // Brand color.
    $brand = new admin_setting_configcolourpicker(
        'theme_myboost/brandcolor',
        get_string('brandcolor', 'theme_myboost'),
        get_string('brandcolor_desc', 'theme_myboost'),
        ''
    );
    $brand->set_updatedcallback('theme_reset_all_caches');
    $page->add($brand);

    $settings->add($page);

    // ========== ADVANCED SETTINGS ==========
    $page = new admin_settingpage(
        'theme_myboost_advanced',
        get_string('advancedsettings', 'theme_myboost')
    );

    $scsspre = new admin_setting_scsscode(
        'theme_myboost/scsspre',
        get_string('rawscsspre', 'theme_myboost'),
        get_string('rawscsspre_desc', 'theme_myboost'),
        '',
        PARAM_RAW
    );
    $scsspre->set_updatedcallback('theme_reset_all_caches');
    $page->add($scsspre);

    $scss = new admin_setting_scsscode(
        'theme_myboost/scss',
        get_string('rawscss', 'theme_myboost'),
        get_string('rawscss_desc', 'theme_myboost'),
        '',
        PARAM_RAW
    );
    $scss->set_updatedcallback('theme_reset_all_caches');
    $page->add($scss);

    $settings->add($page);
}
