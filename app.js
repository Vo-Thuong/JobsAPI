const API_URL = "https://69245ada3ad095fb8473def1.mockapi.io/Product/jobs";
// =================================================================

const jobForm = document.getElementById("jobForm");
const jobListContainer = document.getElementById("jobList");
const submitButton = document.getElementById("submitButton");

// ----------------------------------------------------------------
// --- READ (Đọc) ---
// ----------------------------------------------------------------

async function fetchJobs() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Không thể kết nối đến API.");
    const jobs = await response.json();
    renderJobs(jobs);
  } catch (error) {
    console.error("Lỗi khi tải danh sách việc làm:", error);
    jobListContainer.innerHTML =
      '<p style="text-align: center; color: red;">❌ Không thể tải dữ liệu việc làm. Vui lòng kiểm tra URL MockAPI!</p>';
  }
}

function renderJobs(jobs) {
  jobListContainer.innerHTML = "";
  if (jobs.length === 0) {
    jobListContainer.innerHTML =
      '<p style="text-align: center; color: #777;">Chưa có việc làm nào được đăng.</p>';
    return;
  }

  jobs.forEach((job) => {
    const item = document.createElement("div");
    item.className = "job-item";
    item.innerHTML = `
            <h3>${job.title || "Không có tiêu đề"}</h3>
            <p><strong>Công ty:</strong> ${job.company || "N/A"}</p>
            <p><strong>Địa điểm:</strong> ${job.location || "N/A"}</p>
            <p><strong>Lương:</strong> ${job.salary || "Thỏa thuận"}</p>
            <p><strong>Mô tả:</strong> ${
              job.description || "Không có mô tả chi tiết."
            }</p>
            <div class="actions">
                <button class="btn btn-edit" onclick="editJob('${
                  job.id
                }')">Sửa</button>
                <button class="btn btn-delete" onclick="deleteJob('${
                  job.id
                }')">Xóa</button>
            </div>
        `;
    jobListContainer.appendChild(item);
  });
}

// ----------------------------------------------------------------
// --- CREATE (Tạo) và UPDATE (Cập nhật) ---
// ----------------------------------------------------------------

jobForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const jobId = document.getElementById("jobId").value;
  const jobData = {
    title: document.getElementById("title").value,
    company: document.getElementById("company").value,
    location: document.getElementById("location").value,
    salary: document.getElementById("salary").value,
    description: document.getElementById("description").value,
  };

  if (jobId) {
    // UPDATE
    await updateJob(jobId, jobData);
  } else {
    // CREATE
    await createJob(jobData);
  }
});

// Hàm Tạo mới (CREATE)
async function createJob(jobData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jobData),
    });
    if (!response.ok) throw new Error("Lỗi tạo mới.");
    alert("Đã thêm việc làm thành công!");
    jobForm.reset();
    fetchJobs();
  } catch (error) {
    console.error("Lỗi khi thêm việc làm:", error);
    alert("Lỗi: Không thể thêm việc làm. (Kiểm tra URL)");
  }
}

// Hàm Cập nhật (UPDATE)
async function updateJob(id, jobData) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jobData),
    });
    if (!response.ok) throw new Error("Lỗi cập nhật.");
    alert("Đã cập nhật việc làm thành công!");

    // Reset form và giao diện
    jobForm.reset();
    document.getElementById("jobId").value = "";
    submitButton.textContent = "Thêm Việc Làm";

    fetchJobs();
  } catch (error) {
    console.error(`Lỗi khi cập nhật việc làm ${id}:`, error);
    alert("Lỗi: Không thể cập nhật việc làm. (Kiểm tra URL)");
  }
}

// Chức năng tải dữ liệu vào form để Sửa
async function editJob(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const job = await response.json();

    // Điền dữ liệu vào form
    document.getElementById("jobId").value = job.id;
    document.getElementById("title").value = job.title || "";
    document.getElementById("company").value = job.company || "";
    document.getElementById("location").value = job.location || "";
    document.getElementById("salary").value = job.salary || "";
    document.getElementById("description").value = job.description || "";

    submitButton.textContent = "Cập Nhật Việc Làm";
    window.scrollTo(0, 0); // Cuộn lên đầu trang
  } catch (error) {
    console.error(`Lỗi khi lấy thông tin việc làm ${id} để sửa:`, error);
  }
}

// ----------------------------------------------------------------
// --- DELETE (Xóa) ---
// ----------------------------------------------------------------

async function deleteJob(id) {
  if (!confirm("Bạn có chắc chắn muốn xóa việc làm này không?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Lỗi xóa.");
    alert("Đã xóa việc làm thành công!");
    fetchJobs();
  } catch (error) {
    console.error(`Lỗi khi xóa việc làm ${id}:`, error);
    alert("Lỗi: Không thể xóa việc làm. (Kiểm tra URL)");
  }
}

// Khởi tạo: Tải danh sách việc làm khi trang được load
fetchJobs();
