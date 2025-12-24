chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'ANKI_CONNECT_REQUEST') {

        ankiConnectInvoke(request.action, request.version, request.params)
            .then(result => {
                sendResponse({ success: true, result: result });
            })
            .catch(error => {
                sendResponse({ success: false, error: error.toString() });
            });

        return true;
    }
});

async function ankiConnectInvoke(action, version, params = {}) {
    console.log("DEBUG BACKGROUND: AnkiConnect request");
    console.log("DEBUG BACKGROUND: action:", action);
    console.log("DEBUG BACKGROUND: version:", version);
    console.log("DEBUG BACKGROUND: params:", params);

    if (params.data) {
        console.log("DEBUG BACKGROUND: params.data length:", params.data.length);
        console.log("DEBUG BACKGROUND: params.data first 50:", params.data.substring(0, 50));
        console.log("DEBUG BACKGROUND: params.data last 50:", params.data.substring(params.data.length - 50));
    }

    const requestBody = { action, version, params };
    const requestBodyString = JSON.stringify(requestBody);
    console.log("DEBUG BACKGROUND: Request body length:", requestBodyString.length);

    const response = await fetch('http://127.0.0.1:8765', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: requestBodyString
    });

    if (!response.ok) {
        console.error("DEBUG BACKGROUND: Response not OK:", response.status, response.statusText);
        throw new Error('Failed to connect to AnkiConnect');
    }

    const data = await response.json();
    console.log("DEBUG BACKGROUND: AnkiConnect response:", data);

    if (data.error) {
        console.error("DEBUG BACKGROUND: AnkiConnect error:", data.error);
        throw new Error(data.error);
    }

    if (!data.hasOwnProperty('result')) {
        console.error("DEBUG BACKGROUND: No result in response");
        throw new Error('Failed to get results from AnkiConnect');
    }

    console.log("DEBUG BACKGROUND: Success, result:", data.result);
    return data.result;
}
