<?php
defined('MOODLE_INTERNAL') || die();

/**
 * Post process the CSS tree.
 *
 * @param string $tree
 * @param theme_config $theme
 */
function theme_myboost_css_tree_post_processor($tree, $theme) {
    // Autoprefixer milik boost tetap dipakai.
    $prefixer = new theme_myboost\autoprefixer($tree);
    $prefixer->prefix();
}

/**
 * Inject additional SCSS.
 *
 * @param theme_config $theme
 * @return string
 */
function theme_myboost_get_extra_scss($theme) {
    $content = '';
    $imageurl = $theme->setting_file_url('backgroundimage', 'backgroundimage');

    if (!empty($imageurl)) {
        $content .= '@media (min-width: 768px) { body { ';
        $content .= "background-image: url('$imageurl'); background-size: cover;";
        $content .= ' } }';
    }

    $loginbackgroundimageurl = $theme->setting_file_url('loginbackgroundimage', 'loginbackgroundimage');
    if (!empty($loginbackgroundimageurl)) {
        $content .= 'body.pagelayout-login #page { ';
        $content .= "background-image: url('$loginbackgroundimageurl'); background-size: cover;";
        $content .= ' }';
    }

    return !empty($theme->settings->scss)
        ? "{$theme->settings->scss}\n{$content}"
        : $content;
}

/**
 * Serve theme files.
 */
function theme_myboost_pluginfile(
    $course,
    $cm,
    $context,
    $filearea,
    $args,
    $forcedownload,
    array $options = []
) {
    if ($context->contextlevel == CONTEXT_SYSTEM &&
        in_array($filearea, ['logo', 'backgroundimage', 'loginbackgroundimage'])) {

        $theme = theme_config::load('myboost');

        if (!isset($options['cacheability'])) {
            $options['cacheability'] = 'public';
        }

        return $theme->setting_file_serve($filearea, $args, $forcedownload, $options);
    }

    send_file_not_found();
}

/**
 * User preferences.
 */
function theme_myboost_user_preferences(): array {
    return [
        'drawer-open-block' => [
            'type' => PARAM_BOOL,
            'null' => NULL_NOT_ALLOWED,
            'default' => false,
            'permissioncallback' => [core_user::class, 'is_current_user'],
        ],
        'drawer-open-index' => [
            'type' => PARAM_BOOL,
            'null' => NULL_NOT_ALLOWED,
            'default' => true,
            'permissioncallback' => [core_user::class, 'is_current_user'],
        ],
    ];
}

/**
 * Main SCSS loader.
 */
function theme_myboost_get_main_scss_content($theme) {
    global $CFG;

    $filename = !empty($theme->settings->preset) ? $theme->settings->preset : null;
    $fs = get_file_storage();
    $context = context_system::instance();

    if ($filename === 'default.scss') {
        return file_get_contents($CFG->dirroot . '/theme/boost/scss/preset/default.scss');
    }

    if ($filename === 'plain.scss') {
        return file_get_contents($CFG->dirroot . '/theme/boost/scss/preset/plain.scss');
    }
  
    if ($filename &&
        ($presetfile = $fs->get_file($context->id, 'theme_boost', 'preset', 0, '/', $filename))) {
        return $presetfile->get_content();
    }

    return file_get_contents($CFG->dirroot . '/theme/boost/scss/preset/default.scss');
}

/**
 * Pre SCSS.
 */
function theme_myboost_get_pre_scss($theme) {
    global $CFG;

    $scss = '';
    $configurable = [
        'brandcolor' => ['primary'],
    ];

    foreach ($configurable as $configkey => $targets) {
        $value = $theme->settings->{$configkey} ?? null;
        if (!$value) {
            continue;
        }
        foreach ((array)$targets as $target) {
            $scss .= '$' . $target . ': ' . $value . ";\n";
        }
    }

    if (defined('BEHAT_SITE_RUNNING')) {
        $scss .= "\$behatsite: true;\n";
    }

    if (!empty($theme->settings->scsspre)) {
        $scss .= $theme->settings->scsspre;
    }

    return $scss;
}
