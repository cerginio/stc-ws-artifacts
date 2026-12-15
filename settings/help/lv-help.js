if (new URLSearchParams(location.search).get('lang') === 'lv') {
    document.documentElement.lang = 'lv';
    document.title = 'Rīku palīdzība';
    document.querySelector('h1').textContent = 'Rīki';
    document.querySelector('#searchInput').placeholder = 'Meklēt pēc nosaukuma...';
    document.querySelector('label[for="pageSize"]').textContent = 'Ieraksti lapā:';
    document.querySelector('#tagFilter').previousElementSibling.textContent = 'Filtrēt pēc birkām:';
    document.querySelector('#tagFilter').setAttribute('aria-label', 'Filtrēt pēc birkām');

    const lv = {
        layer_tile_scale_slider: ['Līnijas platums / flīzes izmērs', 'Līnijas platums / flīzes izmērs (×0,5–10)'],
        burn_frame: ['Sadedzināt zīmējumus', 'Spēļošana: sadedzināt zīmējumus'],
        shatter_frame: ['Sadragāt zīmējumus', 'Spēļošana: sadragāt zīmējumus'],
        coloring_apply: ['Krāsot un izpludināt', 'Spēļošana: krāsot un izpludināt ar locīšanu'],
        framing_apply: ['Ierāmēt kadru', 'Pievienot kadram krāsainu apmali'],
        toggle_gamify_settings_panel: ['Rādīt spēļošanas rīkus', 'Pārslēgt spēļošanas rīku paneli'],
        gray_scale_filter_value_slider: ['Pelēktoņu krāsojums', 'Pelēktoņu krāsojums'],
        blur_filter_value_slider: ['Izpludināts krāsojums', 'Izpludināts krāsojums'],
        color_hue_rotation_filter_value_slider: ['Krāsas toņa maiņa', 'Krāsas toņa maiņa'],
        coloring_set_color_filtering: ['Krāsu filtrs', 'Krāsu filtrs (sarkans, zaļš, zils)'],
        fold_image: ['Salocīt attēlu', 'Pieskarties attēlam un turēt, lai to salocītu'],
        unfold_image: ['Atlocīt attēlu', 'Pieskarties attēlam un turēt, lai to atlocītu'],
        framing_size_slider: ['Apmales izmērs', 'Mainīt apmales izmēru'],
        framing_set_color: ['Apmales krāsa', 'Iestatīt apmales krāsu'],
        toggle_frame_speech_editor: ['Pievienot runas burbuli', 'Pievienot runas burbuli'],
        toggle_frame_thermometer: ['Pievienot termometru', 'Pievienot termometru un iestatīt emociju temperatūru'],
        portal_frame_set_aura: ['Kadra emocionālais tonis', 'Iestatīt emocionālā toņa krāsu kā fona laukumu'],
        toggle_story_single_visible_frame: ['Rādīt vienu kadru', 'Rādīt tikai izvēlēto kadru un paslēpt pārējos'],
        toggle_story_frame_on_top: ['Rādīt vienu kadru', 'Rādīt tikai izvēlēto kadru un paslēpt pārējos'],
        portal_toggle: ['Portāls', 'Pārvietot izvēlēto kadru uz skatuves centru'],
        portal_pin_to_outer_next: ['Piespraust kadru', 'Piespraust izvēlēto kadru vecākkadram'],
        toggle_effects_bar: ['Spēļošanas panelis', 'Pārslēgt spēļošanas paneli'],
        basic_background_black_white_toggle: ['Fons', 'Audekla fons: melns vai balts'],
        add_frame: ['Pievienot kadru', 'Pievienot kadru'],
        delete_selected_frame_content: ['Dzēst izvēlēto kadru', 'Dzēst izvēlēto kadru ar saturu'],
        editor_draw_mode_toggle: ['Zīmēt', 'Pārslēgt zīmēšanas režīmu un audekla pusi'],
        editor_hard_erase_mode_toggle: ['Dzēst', 'Dzēst zīmējumus'],
        editor_move_mode_toggle: ['Pārvietot', 'Pārvietot zīmējumus, izvēlēto kadru vai visu audeklu'],
        clear_all_layers: ['Notīrīt visu', 'Notīrīt visus kadrus un zīmējumus'],
        toggle_player_panel: ['Atskaņotājs', 'Atskaņotāja panelis'],
        toggle_effects_panel: ['Efekti', 'Efektu panelis'],
        legacy_editor_draw_mode_toggle: ['Zīmēt', 'Pārslēgt zīmēšanas režīmu un audekla pusi'],
        history_back: ['Solis atpakaļ', 'Atsaukt pievienotos zīmējumus'],
        frames_to_comic_grid: ['Izkārtot stāstu režģī', 'Izkārtot visus kadrus režģī ekrāna pārskatam'],
        expand_selected_or_max_size_frame_to_zone: ['Prezentācijas izkārtojums', 'Piespraust kadru un izkārtot stāstu prezentācijai'],
        new_strip_exposition: ['Jauna kadru josla', 'Izveidot jaunu kadru joslu'],
        delete_all_frames: ['Dzēst visus kadrus', 'Dzēst visus kadrus ar saturu'],
        switch_exposition_direction: ['Joslas virziens', 'Mainīt stāsta joslas virzienu (X vai Y ass)'],
        frames_to_strip_exposition: ['Izkārtot stāstu joslā', 'Izkārtot stāstu joslā'],
        toggle_story_animation: ['Stāsta animācija', 'Pārslēgt stāsta animāciju'],
        focus_on_frame_collection: ['Fokusēt kadru', 'Fokusēt kadru; otrais pieskāriens to ietilpina ekrānā'],
        clone_selected_frame: ['Klonēt kadru', 'Klonēt izvēlētā kadra saturu'],
        flip_frame: ['Apgriezt horizontāli', 'Horizontāli apgriezt izvēlēto kadru vai brīvos zīmējumus'],
        united_frames_toggle: ['Apvienot kadrus', 'Apvienot stāsta kadrus vienā komiksa joslas blokā'],
        change_frames_orientation: ['Mainīt kadru orientāciju', 'Mainīt visu vai tikai izvēlētā kadra orientāciju'],
        frames_new_order_strip_exposition: ['Pielietot jauno kadru secību', 'Saglabāt mainīto kadru secību'],
        basic_load_json_file: ['Ielādēt modeli no JSON', 'Ielādēt modeli no JSON faila'],
        basic_save_json_file: ['Saglabāt modeli JSON', 'Saglabāt modeli JSON failā'],
        reverse_strip_exposition: ['Atskaņot pretējā virzienā', 'Mainīt stāsta atskaņošanas virzienu'],
        toggle_play_strip_exposition: ['Atskaņot / pauzēt joslu', 'Atskaņot vai pauzēt stāsta joslu'],
        set_speed_of_play_strip_exposition: ['Atskaņošanas ātrums', 'Mainīt atskaņošanas ātrumu'],
        next_action_strip_exposition: ['Ātri uz priekšu', 'Paātrināt stāsta atskaņošanu'],
        stop_strip_exposition: ['Apturēt joslu', 'Apturēt stāsta atskaņošanu'],
        show_more_topext_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu rīkus'],
        show_more_effects_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu spēļošanas rīkus'],
        show_more_cbt_emo_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu spēļošanas rīkus'],
        show_more_player_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu atskaņotāja pogas'],
        show_more_tfcbt_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu atskaņotāja pogas'],
        show_more_topmain_tools_toggle: ['Rādīt vairāk', 'Rādīt papildu zīmēšanas rīkus'],
        random_color_toggle: ['Nejaušu krāsu ota', 'Pārslēgt nejaušu krāsu otu'],
        color_mixer_panel_toggle: ['Krāsu jaukšana', 'Pārslēgt krāsu jaukšanas paneli'],
        palette_saturation_to_frame_toggle: ['Kadra piesātinājums', 'Pielietot paletes piesātinājuma izmaiņas kadra krāsām'],
    };
    const tags = {
        'cbt-emo': 'Emocijas', effects: 'Efekti', 'frames-navigation': 'Kadri un navigācija',
        'gamify-settings-coloring': 'Krāsošana', 'gamify-settings-folding': 'Locīšana',
        'gamify-settings-framing': 'Ierāmēšana', 'palette-bar': 'Palete', player: 'Atskaņotājs',
        'tf-cbt': 'CBT rīki', 'top-ext': 'Papildu rīki', 'top-main': 'Zīmēšana',
    };
    for (const [id, [title, desc]] of Object.entries(lv)) {
        Object.assign(data[id], { title, desc, tag: data[id].tag.map(tag => tags[tag] || tag) });
    }
}
