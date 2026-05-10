var url="https://jg-service.onrender.com/api/"

async function apiHandler({
  endpoint,
  onSuccess,
  onFail,
  method = "GET",
  data = null,
  headers = {}
}) {
  try {
    console.log(url+endpoint)
    const response = await fetch(url+endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers
      },
      body: data ? JSON.stringify(data) : null
    });

    const result = await response.json();
    if (!response.ok) {
      onFail(result)
    }else{
      onSuccess && onSuccess(result);
    }
  } catch (error) {
    console.error(`[${method}] Error:`, error);
    onFail && onFail(error);
  }
}