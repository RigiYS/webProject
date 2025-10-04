// Mengambil elemen-elemen DOM yang diperlukan
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Fungsi untuk membuat elemen tugas baru
function createNewTask(taskText) {
    // Membuat elemen li baru
    const listItem = document.createElement('li');
    listItem.className = 'task-item';

    // Menambahkan text tugas
    const taskTextSpan = document.createElement('span');
    taskTextSpan.className = 'task-text';
    taskTextSpan.textContent = taskText;

    // Membuat tombol complete
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = 'Complete';

    // Membuat tombol delete
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    // Menambahkan elemen-elemen ke dalam li
    listItem.appendChild(taskTextSpan);
    listItem.appendChild(completeBtn);
    listItem.appendChild(deleteBtn);

    // Menambahkan li ke dalam daftar tugas (ul)
    taskList.appendChild(listItem);
}

// Fungsi untuk menangani penambahan tugas
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        createNewTask(taskText);
        taskInput.value = ''; // Mengosongkan input field
    }
}

// Menambahkan event listener ke tombol "Tambah Tugas"
addTaskBtn.addEventListener('click', addTask);

// Menambahkan event listener ke tombol "Enter" pada input
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Menambahkan event listener ke daftar tugas untuk menangani tombol
taskList.addEventListener('click', function(event) {
    const target = event.target;
    const listItem = target.closest('.task-item');

    if (!listItem) {
        return; // Keluar jika bukan item tugas
    }

    if (target.classList.contains('complete-btn')) {
        // Jika tombol "Complete" diclick, tambahkan atau hapus kelas 'completed'
        listItem.classList.toggle('completed');

        // Mengubah teks tombol berdasarkan status tugas
        if (listItem.classList.contains('completed')) {
            target.textContent = 'Cancel';
        } else {
            target.textContent = 'Complete'
        }

    } else if (target.classList.contains('delete-btn')) {
        // Jika tombol "Delete" diclick, hapus elemen dari DOM
        listItem.remove()
    }
});