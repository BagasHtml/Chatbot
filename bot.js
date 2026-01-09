const pertanyaan = document.getElementById("pertanyaan");
const jawaban = document.getElementById("jawaban");

let init = 0;

const botSay = (data) => {
  return [
    "Halo, saya BagasBot, siapa namamu?. dan saya akan membantu kamu disini.",
    `Halo ${data?.nama}!, apakah kamu ingin mengetahui ini webiste apa?`,
    `Apa?, ${data?.jawaban}, wah, kamu semangat sekali, baik. Jadi, website ini adalah, ..., apakah kamu mau tau website ini fokus kemana?`,
    `Okee, karena jawabanmu ${data?.nama} aku jelasin ya. jadi, website ini ..., kira" begitu deh.`,
    `wah, kamu banyak nanya, ya. Bagus! Jika ada pertanyaan lebih lanjut, bisa tanyakan ke nomor ini yaa: 6281321720348`,
    `Maaf aku di Program hanya untuk menjawab pertanyaan simple. Bisa langsung chat Wa ini saja yaa: 6281321720348`,
  ];
};

pertanyaan.innerHTML = botSay()[0];
pertanyaan.style.fontWeight = "bold";
pertanyaan.style.fontFamily = "Poppins, sans-serif";
pertanyaan.style.fontSize = "14px";

function startBot() {
  init++;

  if (init === 1) {
    botDelay({ nama: jawaban.value });
  } else if (init === 2) {
    botDelay({ jawaban: jawaban.value });
  } else if (init === 3) {
    botDelay({ nama: jawaban.value });
  } else if (init === 4) {
    botDelay({ nama: jawaban.value });
  } else if (init === 5) {
    finishing();
  } else {
    botEnd();
  }
}

function botDelay(jawabanUser) {
  pertanyaan.innerHTML = "sedang memuat pertanyaan...";
  setTimeout(() => {
    pertanyaan.innerHTML = botSay(jawabanUser)[init];
  }, 2500);

  jawaban.value = "";
}

function finishing() {
  pertanyaan.innerHTML =
    "Terimakasih ya sudah tanya ke Saya, senang bisa membantu! 😊🚀";
  jawaban.value = "";
}

function botEnd() {
  window.location.reload;
}
