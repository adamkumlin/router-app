import { API_BASE_URL, API_PORT } from '$app/env/private';
import { onMount } from 'svelte';

export async function getRouterData() {
    const responses = await Promise.all([
        fetch(`http://${API_BASE_URL}:${API_PORT}/router/info`),
        fetch(`http://${API_BASE_URL}:${API_PORT}/router/status`),
        fetch(`http://${API_BASE_URL}:${API_PORT}/router/devices`)
    ]);
    
    const hasErrors = responses.some(res => !res.ok);
    
    if (hasErrors) {
        throw new Error("API Error");
    }
    
    const data = Promise.all(responses.map(res => res.json()));
    
    return data;
}
