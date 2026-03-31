const DB_NAME = "inspectionDB";

function saveLocal(key,data){

  localStorage
  .setItem(key,JSON.stringify(data));

}

function loadLocal(key){

  return JSON.parse(
    localStorage.getItem(key)
  );

}