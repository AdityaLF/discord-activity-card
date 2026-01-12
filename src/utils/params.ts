
export function parseConfig(searchParams: URLSearchParams) {
    return {
        bg: searchParams.get('bg') ? `#${searchParams.get('bg')}` : '#141414',
        border: searchParams.get('border') ? `#${searchParams.get('border')}` : '#27272A',
        title: searchParams.get('title') ? `#${searchParams.get('title')}` : '#ffffff',
        name: searchParams.get('name_color') ? `#${searchParams.get('name_color')}` : '#ffffff',
        text: searchParams.get('text') ? `#${searchParams.get('text')}` : '#b0b0b0',
        time: searchParams.get('time') ? `#${searchParams.get('time')}` : '#b0b0b0',
        barBg: searchParams.get('bar_bg') ? `#${searchParams.get('bar_bg')}` : '#424242',
        barFg: searchParams.get('bar_fg') ? `#${searchParams.get('bar_fg')}` : '#ffffff',
        showProfile: searchParams.get('profile') === 'true',
        showSmall: searchParams.get('small_image') === 'true',
        showDecoration: searchParams.get('decoration') === 'true',
        nameType: searchParams.get('name_type') || 'username',
        hiddenIds: (searchParams.get('hide_ids') || '').split(',').filter(Boolean).map(id => id.trim().toLowerCase())
    };
}
