async function createPdf(data){

  return await api(
    "generatePdf",
    data
  );

}