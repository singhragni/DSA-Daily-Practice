// Print all even number
function evenNumber(ar) {
  try {
    if (!Array.isArray(ar)) throw new Error(`arr is not valid array`);
    if(ar.length<0) throw new Error( `arr length is less then zero.`);
    for (let i = 0; i < ar.length; i++) {
      if (ar[i] % 2 == 0) console.log(ar[i]);
    }
  } catch (er) {
    console.log(er.message);
  }
}

let ar = "";
evenNumber(ar);


// -----------map , filter

const result = [2,3,9,12].map((data) => data%2==0);
console.log(result);


const resultData = [2,3,9,12].filter((data) => data%2==0);
console.log(resultData);


const resultCap = [2,3,9,12].map((data) => {if(data%2==0) return data });
console.log(resultCap);

