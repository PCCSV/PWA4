navigator.serviceWorker
.register("service-worker.js");

async function loadProjects(){

  const projects =
  await api("getProjects");

  const select =
  document
  .getElementById("projectFilter");

  projects.forEach(p=>{

    const opt =
    document.createElement("option");

    opt.value = p[1];
    opt.innerHTML = p[1];

    select.appendChild(opt);

  });

}

async function saveInspection(){

  const gps =
  await getGps();

  const data = {

    project:
    projectFilter.value,

    title:
    title.value,

    status:
    "open",

    gps:gps

  };

  if(navigator.onLine){

    await api(
      "saveInspection",
      data
    );

  } else {

    queueSave(data);

  }

}

function getGps(){

  return new Promise(resolve=>{

    navigator.geolocation
    .getCurrentPosition(pos=>{

      resolve(
        pos.coords.latitude
        + ","
        + pos.coords.longitude
      );

    });

  });

}

loadProjects();

function openInspection(id = null){

  if(id){

    localStorage.setItem(
      "currentInspectionId",
      id
    );

  } else {

    localStorage.removeItem(
      "currentInspectionId"
    );

  }

  window.location.href =
    "inspection.html";

}