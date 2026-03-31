let queue = [];

function queueSave(data){

  queue.push(data);

  localStorage.setItem(
    "queue",
    JSON.stringify(queue)
  );

}

async function syncQueue(){

  queue =
  JSON.parse(
    localStorage.getItem("queue") || "[]"
  );

  for (let item of queue){

    await api("saveInspection",item);

  }

  queue = [];

  localStorage.setItem(
    "queue",
    "[]"
  );

}