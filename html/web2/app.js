document.addEventListener("DOMContentLoaded", function () {
    const statusDiv = document.getElementById("status");
    const tableEl = document.getElementById("dataTable");
    const tbodyEl = document.getElementById("studentBody");

    // Gọi API thông qua đường dẫn tương đối qua Nginx Reverse Proxy
    fetch("/api/tacke")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP status: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            if (data.ok === 1) {
                statusDiv.innerHTML = `<span style="color: green; font-weight: bold;">Trạng thái API: ${data.msg}</span>`;
                tbodyEl.innerHTML = "";
                data.dssv.forEach((item, index) => {
                    const row = `<tr>
                        <td>${index + 1}</td>
                        <td>${item.name}</td>
                        <td>$${item.money}</td>
                    </tr>`;
                    tbodyEl.innerHTML += row;
                });
                tableEl.style.display = "table";
            } else {
                statusDiv.innerText = "Lỗi dữ liệu API trả về";
            }
        })
        .catch(error => {
            console.error("Lỗi API:", error);
            statusDiv.innerHTML = `<span style="color: red; font-weight: bold;">Lỗi kết nối API: ${error.message}</span>`;
        });
});
