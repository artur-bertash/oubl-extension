
window.addEventListener('oubl-anki-request', async (event) => {
    const { action, version, params, requestId } = event.detail;

    try {
        const response = await chrome.runtime.sendMessage({
            type: 'ANKI_CONNECT_REQUEST',
            action,
            version,
            params
        });


        window.dispatchEvent(new CustomEvent('oubl-anki-response', {
            detail: {
                requestId,
                success: response.success,
                result: response.result,
                error: response.error
            }
        }));
    } catch (error) {

        window.dispatchEvent(new CustomEvent('oubl-anki-response', {
            detail: {
                requestId,
                success: false,
                error: error.toString()
            }
        }));
    }
});


window.dispatchEvent(new CustomEvent('oubl-extension-ready'));
