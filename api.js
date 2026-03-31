const API_URL =
localStorage.getItem("endpoint")
|| "https://script.google.com/macros/s/AKfycbxkYbvJa4itqXt35OSmmXImWS2mv_vKs_kKJplzshljmMAdk4KBkVE9saUyhZ5UMYcYYg/exec";

async function api(action,data){

  const res =
  await fetch(
    API_URL + "?action=" + action,
    {
      method:"POST",
      body:JSON.stringify(data)
    });

  return await res.json();

}