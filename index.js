let csv_data = [];

window.onload = () => {
    const originZip = document.getElementById('origin-zip');
    const destZip = document.getElementById('dest-zip');

    const originText = document.getElementById('origin-text');
    const destText = document.getElementById('dest-text');

    const mapsLink = document.getElementById('maps-link');

    function getLocationByZip(zip) {
        const foundRow = csv_data.find(row => row[1] === zip);
        if (foundRow) {
            return {
                lat: foundRow[4],
                lon: foundRow[5],
                city: foundRow[2],
                state: foundRow[3],
            }
        }
    }

    function onInputChanged(originZip, destinationZip) {
        const originLoc = getLocationByZip(originZip);
        const destLoc = getLocationByZip(destinationZip);

        if (originLoc) {
            originText.innerText = `(${originLoc.lat}, ${originLoc.lon}) [${originLoc.city}, ${originLoc.state}]`;
        } else {
            originText.innerText = 'Invalid Origin Zip';
        }

        if (destLoc) {
            destText.innerText = `(${destLoc.lat}, ${destLoc.lon}) [${destLoc.city}, ${destLoc.state}]`;
        } else {
            destText.innerText = 'Invalid Origin Zip';
        }

        if (originLoc && destLoc) {
            const link = `https://www.google.com/maps/dir/?api=1&origin=${originLoc.lat},${originLoc.lon}&destination=${destLoc.lat},${destLoc.lon}&travelmode=car`;
            mapsLink.setAttribute('href', link);
            mapsLink.innerText = link;
        } else {
            mapsLink.setAttribute('href', '#')
            mapsLink.innerText = 'Invalid input';
        }
    }

    function setupInputListeners() {
        originZip.addEventListener('input', e => {
            onInputChanged(e.target.value, destZip.value);
        })

        destZip.addEventListener('input', e => {
            onInputChanged(originZip.value, e.target.value);
        })

        onInputChanged(originZip.value, destZip.value);
    }

    Papa.parse('ZIP_Code_Population_Weighted_Centroids_-8037460774014549482.csv', {
        download: true,
        complete: (results) => {
            csv_data = results.data;
            setupInputListeners();
        }
    });
}
