const api = (endpoint) => {
    let baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    if (!baseUrl.endsWith('/')) baseUrl += '/';
    // Remove leading slash from endpoint if present
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    return `${baseUrl}api/${cleanEndpoint}`;
}
export default api;