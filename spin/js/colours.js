// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
function getNextColor(index, prevColor) {
    let colorIndex = index % colors.length;
    // Ensure no two adjacent colors are the same
    if (index > 0 && colors[colorIndex] === prevColor) {
        colorIndex = (colorIndex + 1) % colors.length;
    }
    return colors[colorIndex];
}

window.getNextColor = getNextColor;
