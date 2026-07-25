export async function getHealth() {
    const response = await fetch('http://localhost:8080/health');
    return response.json();
}
