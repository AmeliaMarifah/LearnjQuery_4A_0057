
const inputTugas = $("#inputTugas");
const btntambah = $("#btnTambah");
const daftarTugas = $("#daftarTugas");
const inputTanggal = $("#inputTanggal");

let daftarTugasArray = [];
let indexTugasYangDiedit = null;

$("#btnTambah").click(function() {
    let teksTugas = $("#inputTugas").val();

    if(teksTugas === "") {
        alert("Data harus dimasukkan!");
        return;
    }

    daftarTugasArray.push({
        nama: teksTugas,
        tanggal: $("#inputTanggal").val(),
        status: "pending"
    });

    // const warnabaru = document.querySelectorAll("li");
    // warnabaru.forEach((item, index) => {
    //     if(index % 2 === 0) {
    //         item.style.color = "red";
    //     } else {
    //         item.style.color = "green";
    //     }
    // });

    $("#inputTugas").val("");
    $("#inputTanggal").val("");
    tampilkanTugas();
});

function tampilkanTugas() {
    $("#daftarTugas").empty();

    $.each(daftarTugasArray, function(index, tugas) {
        let tanggalTampil = tugas.tanggal ? tugas.tanggal : "Tanpa tanggal";
        let itemTugas = $("<li>");
        let spanbaru = $("<span>").html(
            `<b>${tugas.nama}</b> — ${tanggalTampil} 
            <span class="badge badge-${tugas.status}">[${tugas.status}]</span>`
        );

        let tombolStatus = $("<button>")
            .text("Status")
            .click(function() { gantiStatus(index); });

        let tombolEdit = $("<button>")
            .text("Edit")
            .click(function() { editTugas(index); });

        let tombolHapus = $("<button>")
            .text("Hapus")
            .click(function() { hapusTugas(index); });

        itemTugas.append(spanbaru);
        itemTugas.append(tombolStatus);
        itemTugas.append(tombolEdit);
        itemTugas.append(tombolHapus);

        if (index % 2 === 0) {
            itemTugas.css("color", "red");
        } else {
            itemTugas.css("color", "green");
        }
        $("#daftarTugas").append(itemTugas);
    });
}

function gantiStatus(index) {
    let siklusStatus = {
        pending: "progress",
        progress: "done",
        done: "pending"
    };
    daftarTugasArray[index].status = siklusStatus[daftarTugasArray[index].status];
    tampilkanTugas();
}

function hapusTugas(index) {
    let konfirmasi = confirm("Yakin ingin menghapus tugas ini?");
    if (konfirmasi) {
        daftarTugasArray.splice(index, 1);
        tampilkanTugas();
    }
}

function editTugas(index) {
    let namaBaru = prompt("Edit nama tugas:", daftarTugasArray[index].nama);
    let tanggalBaru = prompt("Edit tanggal (YYYY-MM-DD):", daftarTugasArray[index].tanggal);
    if (namaBaru !== null && namaBaru.trim() !== "") {
        daftarTugasArray[index].nama = namaBaru.trim();
        daftarTugasArray[index].tanggal = tanggalBaru || daftarTugasArray[index].tanggal;
        tampilkanTugas();
    }
}
