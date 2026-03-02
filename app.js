document.addEventListener('DOMContentLoaded', () => {
    const loadingEl = document.getElementById('loading');
    const locationDataEl = document.getElementById('location-data');
    const errorMessageEl = document.getElementById('error-message');
    const latValueEl = document.getElementById('lat-value');
    const lngValueEl = document.getElementById('lng-value');
    const toastEl = document.getElementById('toast');
    const copyBtns = document.querySelectorAll('.copy-btn');

    // Format number to use comma and have 6 decimal places
    const formatCoordinate = (coord) => {
        return coord.toFixed(6).replace('.', ',');
    };

    const showLocation = (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        latValueEl.value = formatCoordinate(latitude);
        lngValueEl.value = formatCoordinate(longitude);

        loadingEl.classList.add('hidden');
        locationDataEl.classList.remove('hidden');
    };

    const showError = (error) => {
        loadingEl.classList.add('hidden');
        errorMessageEl.classList.remove('hidden');
        
        switch(error.code) {
            case error.PERMISSION_DENIED:
                errorMessageEl.textContent = "Usuário negou a solicitação de Geolocalização.";
                break;
            case error.POSITION_UNAVAILABLE:
                errorMessageEl.textContent = "As informações de localização não estão disponíveis.";
                break;
            case error.TIMEOUT:
                errorMessageEl.textContent = "A solicitação para obter a localização expirou.";
                break;
            case error.UNKNOWN_ERROR:
                errorMessageEl.textContent = "Ocorreu um erro desconhecido.";
                break;
        }
    };

    // Get Geolocation
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(showLocation, showError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        });
    } else {
        loadingEl.classList.add('hidden');
        errorMessageEl.classList.remove('hidden');
        errorMessageEl.textContent = "A geolocalização não é suportada pelo seu navegador.";
    }

    // Copy to clipboard functionality
    let toastTimeout;
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const inputEl = document.getElementById(targetId);
            
            // Select text and copy
            inputEl.select();
            inputEl.setSelectionRange(0, 99999); // For mobile devices
            
            navigator.clipboard.writeText(inputEl.value).then(() => {
                // Show toast
                toastEl.classList.add('show');
                
                // Visual feedback on button
                btn.classList.add('copied');
                
                // Reset visual feedback
                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    toastEl.classList.remove('show');
                    btn.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Falha ao copiar: ', err);
                alert("Erro ao copiar para a área de transferência.");
            });
        });
    });
});
