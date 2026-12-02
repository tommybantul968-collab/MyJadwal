<!DOCTYPE html>
<html lang="id" class="dark">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MyJadwal - Portal Kuliah & Organisasi Mahasiswa</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        darkBg: '#070b19',
                        cardBg: '#0f172a',
                        cardHover: '#131d38',
                        neonBg: '#0a001a',
                        neonCard: '#1b003a',
                    }
                }
            }
        }
    </script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"></script>
    <link rel="manifest" href="manifest.json">
    <style>
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(15, 23, 42, 0.6);
            border-radius: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(99, 102, 241, 0.4);
            border-radius: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(99, 102, 241, 0.7);
        }

        @media print {
            .page-break {
                page-break-after: always;
            }
        }
    </style>
</head>

<body id="appBody"
    class="bg-gradient-to-br from-[#070b19] via-[#0f172a] to-[#1e1b4b] text-slate-100 min-h-screen flex flex-col transition-colors duration-300">

    <div id="toastContainer" class="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"></div>

    <!-- SCREEN 1: LOGIN (USERNAME & PASSWORD / TAMU) -->
    <div id="authScreen" class="fixed inset-0 z-50 bg-[#070b19] flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-6 text-center">
            <div
                class="w-16 h-16 bg-gradient-to-tr from-pink-600 via-purple-600 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-pink-500/30">
                <i data-lucide="calendar-check" class="w-8 h-8 text-white"></i>
            </div>
            <div>
                <h1 class="text-xl font-extrabold text-slate-900 dark:text-white">MyJadwal PWA Workspace</h1>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Portal Kuliah, Tugas, Agenda & Hitung Mundur
                    Real-Time</p>
            </div>
            <form onsubmit="handleCredentialLogin(event)" class="space-y-4 text-left pt-2">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Username</label>
                    <input type="text" id="loginUsername" required placeholder="Masukkan Username..."
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-white text-xs">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
                    <input type="password" id="loginPassword" required placeholder="Masukkan Password..."
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-white text-xs">
                </div>
                <button type="submit"
                    class="w-full py-3 px-4 bg-gradient-to-r from-pink-600 to-indigo-600 hover:opacity-90 rounded-xl font-bold text-xs text-white shadow-md transition">
                    Masuk Workspace
                </button>
            </form>
            <div class="relative flex py-1 items-center">
                <div class="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                <span class="flex-shrink mx-4 text-slate-400 text-[10px]">ATAU</span>
                <div class="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <button onclick="openGuestLoginModal()"
                class="w-full py-3 px-4 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-2xl font-bold text-xs text-slate-700 dark:text-slate-300 transition">
                Masuk sebagai Tamu (Hanya Lihat)
            </button>
        </div>
    </div>

    <!-- MODAL INPUT ID UNIK UNTUK TAMU -->
    <div id="modalGuestLogin"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl text-xs space-y-4 my-auto">
            <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2"><i
                        data-lucide="key-round" class="w-4 h-4 text-emerald-400"></i> Masukkan ID Unik Tamu</h3>
                <button onclick="closeGuestLoginModal()"
                    class="text-slate-400 hover:text-slate-900 dark:hover:text-white"><i data-lucide="x"
                        class="w-5 h-5"></i></button>
            </div>
            <p class="text-slate-500 dark:text-slate-400 text-[11px]">Sebagai Tamu, masukkan ID unik dashboard untuk
                melihat data.</p>
            <form onsubmit="handleGuestLogin(event)" class="space-y-3">
                <input type="text" id="guestInputUniqueId" required placeholder="Contoh: MJ-849201"
                    class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white uppercase font-mono">
                <button type="submit"
                    class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold text-white">Masuk
                    sebagai Tamu</button>
            </form>
        </div>
    </div>

    <!-- MAIN APP WRAPPER -->
    <div id="mainApp" class="hidden flex-1 flex flex-col">
        <header
            class="bg-white/80 dark:bg-[#0f172a]/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 px-4 sm:px-8 py-3 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div
                    class="w-10 h-10 bg-gradient-to-tr from-pink-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                    <i data-lucide="calendar-check" class="w-5 h-5 text-white"></i>
                </div>
                <div>
                    <h2 class="text-sm font-extrabold text-slate-900 dark:text-white tracking-wide">MyJadwal PWA</h2>
                    <p class="text-[10px] text-pink-500 dark:text-pink-400 font-semibold">Workspace Akademik &
                        Organisasi</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button id="headerInstallBtn" onclick="installPWAApp()"
                    class="hidden p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition shadow-md flex items-center gap-1.5 text-xs font-bold px-3">
                    <i data-lucide="download-cloud" class="w-4 h-4"></i> <span class="hidden sm:inline">Instal
                        PWA</span>
                </button>
                <button onclick="cycleAppTheme()"
                    class="p-2 bg-slate-100 dark:bg-[#131d38] hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition"
                    title="Ganti Tema">
                    <i data-lucide="sun-medium" class="w-4 h-4"></i>
                </button>
            </div>
        </header>

        <nav
            class="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-3 py-2 grid grid-cols-4 sm:flex sm:justify-around items-center gap-1.5 sm:gap-0 max-w-4xl mx-auto sm:rounded-t-3xl shadow-2xl">
            <button onclick="switchTab('dashboard')" id="nav-dashboard"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-pink-600 via-violet-600 to-indigo-600 text-white font-bold text-[11px] sm:text-xs transition-all shadow-sm">
                <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Utama</span>
            </button>
            <button onclick="switchTab('agenda')" id="nav-agenda"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="calendar-days" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Agenda</span>
            </button>
            <button onclick="switchTab('tugas')" id="nav-tugas"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="check-square" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Tugas</span>
            </button>
            <button onclick="switchTab('notulensi')" id="nav-notulensi"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="file-text" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Notulensi</span>
            </button>
            <button onclick="switchTab('jadwal')" id="nav-jadwal"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="book-open" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Kuliah</span>
            </button>
            <button onclick="switchTab('keuangan')" id="nav-keuangan"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="wallet" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Kas</span>
            </button>
            <button onclick="switchTab('kalender')" id="nav-kalender"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="calendar" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Kalender</span>
            </button>
            <button onclick="switchTab('pengaturan')" id="nav-pengaturan"
                class="nav-btn flex flex-col sm:flex-row items-center justify-center sm:gap-2 p-2 sm:px-3 sm:py-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-[11px] sm:text-xs transition-all">
                <i data-lucide="settings" class="w-4 h-4 shrink-0 mb-1 sm:mb-0"></i>
                <span>Sistem</span>
            </button>
        </nav>

        <main class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 pb-32 sm:pb-28 space-y-6">
            <!-- DASHBOARD -->
            <section id="view-dashboard" class="space-y-6">
                <!-- BANNER JAM & HARI REAL TIME -->
                <div
                    class="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 border border-pink-500/40 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 text-white">
                    <div class="space-y-1 text-center md:text-left">
                        <span id="realtimeDayDate"
                            class="text-xs font-bold text-pink-200 uppercase tracking-widest">Senin, 01 Januari
                            2026</span>
                        <h3 class="text-2xl sm:text-3xl font-black tracking-tight" id="realtimeClock">00.00.00 WIB</h3>
                        <p class="text-xs text-slate-100">Halo, <span id="dashUserName"
                                class="font-bold text-pink-200">Tommy Bantul</span>! <span
                                id="dashUserEmail">@TommyBantul</span></p>
                    </div>
                    <div
                        class="flex items-center gap-3 bg-black/30 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
                        <div>
                            <span class="text-[10px] text-pink-200 block uppercase font-semibold">ID Workspace
                                Bersama</span>
                            <span id="dashAccessID" class="text-xs font-mono font-bold text-cyan-300">MJ-849201</span>
                        </div>
                        <button onclick="copyAccessID()"
                            class="p-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition" title="Salin ID">
                            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </div>

                <!-- PINTASAN HARI INI & BESOK -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button onclick="filterAgendaByShortcut('today')"
                        class="app-card bg-white dark:bg-[#0f172a] border border-pink-500/30 hover:border-pink-500 p-4 rounded-2xl flex items-center justify-between shadow-sm transition text-left group">
                        <div class="flex items-center gap-3">
                            <div
                                class="w-10 h-10 rounded-xl bg-pink-500/15 text-pink-500 flex items-center justify-center font-bold">
                                <i data-lucide="calendar" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <h4
                                    class="text-xs font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition">
                                    Agenda Hari Ini</h4>
                                <p id="badgeCountToday" class="text-[11px] text-slate-500">0 Agenda • 0 Tugas</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
                    </button>
                    <button onclick="filterAgendaByShortcut('tomorrow')"
                        class="app-card bg-white dark:bg-[#0f172a] border border-indigo-500/30 hover:border-indigo-500 p-4 rounded-2xl flex items-center justify-between shadow-sm transition text-left group">
                        <div class="flex items-center gap-3">
                            <div
                                class="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center font-bold">
                                <i data-lucide="calendar-days" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <h4
                                    class="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition">
                                    Agenda Besok</h4>
                                <p id="badgeCountTomorrow" class="text-[11px] text-slate-500">0 Agenda • 0 Tugas</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
                    </button>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
                        <div class="flex items-center justify-between text-slate-500 dark:text-slate-400">
                            <span class="text-xs font-bold uppercase tracking-wider">Tugas Kuliah</span>
                            <i data-lucide="check-square" class="w-4 h-4 text-amber-500"></i>
                        </div>
                        <h3 id="statTotalTugas" class="text-2xl font-black text-slate-900 dark:text-white">0</h3>
                        <p id="statTugasPct" class="text-[11px] text-emerald-600 font-semibold">0% Terkumpul</p>
                    </div>
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
                        <div class="flex items-center justify-between text-slate-500 dark:text-slate-400">
                            <span class="text-xs font-bold uppercase tracking-wider">Agenda Kegiatan</span>
                            <i data-lucide="calendar-days" class="w-4 h-4 text-pink-500"></i>
                        </div>
                        <h3 id="statTotalAgenda" class="text-2xl font-black text-slate-900 dark:text-white">0</h3>
                        <p id="statAgendaPending" class="text-[11px] text-pink-600 font-semibold">0 Belum Terlaksana</p>
                    </div>
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
                        <div class="flex items-center justify-between text-slate-500 dark:text-slate-400">
                            <span class="text-xs font-bold uppercase tracking-wider">Notulensi Rapat</span>
                            <i data-lucide="file-text" class="w-4 h-4 text-indigo-500"></i>
                        </div>
                        <h3 id="statTotalNotulensi" class="text-2xl font-black text-slate-900 dark:text-white">0</h3>
                        <p class="text-[11px] text-indigo-600 font-semibold">Dokumen Disahkan</p>
                    </div>
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
                        <div class="flex items-center justify-between text-slate-500 dark:text-slate-400">
                            <span class="text-xs font-bold uppercase tracking-wider">Kas Organisasi</span>
                            <i data-lucide="wallet" class="w-4 h-4 text-emerald-500"></i>
                        </div>
                        <h3 id="statTotalIncome" class="text-xl font-black text-slate-900 dark:text-white">Rp 0</h3>
                        <p class="text-[11px] text-emerald-600 font-semibold">Pemasukan Bersih</p>
                    </div>
                </div>

                <!-- HITUNG MUNDUR & PINTASAN AGENDA / TUGAS TERDEKAT -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-indigo-500/30 rounded-3xl p-5 shadow-sm space-y-3">
                        <div class="flex items-center justify-between">
                            <h4 class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <i data-lucide="timer" class="w-4 h-4 text-amber-500"></i> Hitung Mundur Agenda Terdekat
                            </h4>
                            <button onclick="playAlarmSound(true)"
                                class="px-2.5 py-1 bg-amber-500/20 text-amber-600 dark:text-amber-300 rounded-lg text-[10px] font-bold flex items-center gap-1">
                                <i data-lucide="volume-2" class="w-3 h-3"></i> Tes Alarm
                            </button>
                        </div>
                        <div id="dashboardCountdownAgenda" class="space-y-2 text-xs">
                            <p class="text-slate-500 text-center py-3">Tidak ada agenda mendatang.</p>
                        </div>
                    </div>
                    <div
                        class="app-card bg-white dark:bg-[#0f172a] border border-pink-500/30 rounded-3xl p-5 shadow-sm space-y-3">
                        <div class="flex items-center justify-between">
                            <h4 class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <i data-lucide="hourglass" class="w-4 h-4 text-pink-500"></i> Hitung Mundur Deadline
                                Tugas
                            </h4>
                            <button onclick="switchTab('tugas')"
                                class="px-2.5 py-1 bg-indigo-600/20 text-indigo-500 dark:text-indigo-300 rounded-lg text-[10px] font-bold">Kelola
                                Tugas</button>
                        </div>
                        <div id="dashboardCountdownTask" class="space-y-2 text-xs">
                            <p class="text-slate-500 text-center py-3">Tidak ada deadline tugas aktif.</p>
                        </div>
                    </div>
                </div>

                <!-- Widget Kalender Interaktif di Dashboard -->
                <div
                    class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                    <div class="flex items-center justify-between">
                        <h4 id="dashCalendarMonthYear"
                            class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <i data-lucide="calendar" class="w-4 h-4 text-indigo-500"></i> Kalender Interaktif
                        </h4>
                        <div class="flex gap-1.5">
                            <button onclick="changeDashMonth(-1)"
                                class="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-bold">&larr;</button>
                            <button onclick="changeDashMonth(1)"
                                class="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-bold">&rarr;</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400">
                        <span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span>
                    </div>
                    <div id="dashCalendarGrid" class="grid grid-cols-7 gap-1.5"></div>
                </div>
            </section>

            <!-- VIEW AGENDA -->
            <section id="view-agenda" class="hidden space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white">Manajemen Agenda Kegiatan</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Ubah kriteria & status agenda langsung
                            pada kartu tanpa klik edit.</p>
                    </div>
                    <button id="btnAddAgenda" onclick="openAgendaModal()"
                        class="bg-gradient-to-r from-pink-600 to-rose-600 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md guest-hide">
                        <i data-lucide="plus" class="w-4 h-4"></i> Tambah Agenda
                    </button>
                </div>
                <div id="agendaGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
            </section>

            <!-- VIEW TUGAS -->
            <section id="view-tugas" class="hidden space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white">Manajemen Tugas Kuliah</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Ganti status pengerjaan & pengumpulan
                            tugas secara langsung tanpa klik edit.</p>
                    </div>
                    <button id="btnAddTugas" onclick="openTugasModal()"
                        class="bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md guest-hide">
                        <i data-lucide="plus" class="w-4 h-4"></i> Tambah Tugas
                    </button>
                </div>
                <div id="tugasGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
            </section>

            <!-- NOTULENSI -->
            <section id="view-notulensi" class="hidden space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white">Notulensi Rapat & Pengesahan
                            Dokumen</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Dokumentasikan rapat resmi dengan tata
                            letak tanda tangan pojok bawah.</p>
                    </div>
                    <button id="btnAddNotulensi" onclick="openSelectSignModalForNew()"
                        class="bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md guest-hide">
                        <i data-lucide="plus" class="w-4 h-4"></i> Buat Notulensi Baru
                    </button>
                </div>
                <div id="notulensiGrid" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
            </section>

            <!-- VIEW JADWAL KULIAH -->
            <section id="view-jadwal" class="hidden space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white">Jadwal Kuliah Mingguan</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Atur dan edit jadwal mata kuliah Anda.</p>
                    </div>
                    <button id="btnAddJadwal" onclick="openJadwalModal()"
                        class="bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md guest-hide">
                        <i data-lucide="plus" class="w-4 h-4"></i> Tambah Jadwal
                    </button>
                </div>
                <div id="jadwalWeekGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
            </section>

            <!-- KEUANGAN -->
            <section id="view-keuangan" class="hidden space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white">Keuangan & Kas Organisasi</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Catat transaksi kas masuk dan keluar.</p>
                    </div>
                    <button id="btnAddFinance" onclick="openFinanceModal()"
                        class="bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md guest-hide">
                        <i data-lucide="plus" class="w-4 h-4"></i> Catat Transaksi
                    </button>
                </div>
                <div
                    class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
                    <table class="w-full text-left text-xs">
                        <thead>
                            <tr class="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                                <th class="pb-3 font-semibold">Tanggal</th>
                                <th class="pb-3 font-semibold">Keterangan</th>
                                <th class="pb-3 font-semibold">Jenis</th>
                                <th class="pb-3 font-semibold text-right">Jumlah</th>
                                <th class="pb-3 font-semibold text-center action-col">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="financeTableBody" class="divide-y divide-slate-100 dark:divide-slate-800/60"></tbody>
                    </table>
                </div>
            </section>

            <!-- KALENDER -->
            <section id="view-kalender" class="hidden space-y-5">
                <div
                    class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                    <div class="flex items-center justify-between">
                        <h3 id="calendarFullMonthYear" class="text-base font-bold text-slate-900 dark:text-white">Bulan
                            Tahun</h3>
                        <div class="flex gap-2">
                            <button onclick="changeMonth(-1)"
                                class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-slate-300 font-bold">Sebelumnya</button>
                            <button onclick="changeMonth(1)"
                                class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl text-slate-600 dark:text-slate-300 font-bold">Berikutnya</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500">
                        <span>Minggu</span><span>Senin</span><span>Selasa</span><span>Rabu</span><span>Kamis</span><span>Jumat</span><span>Sabtu</span>
                    </div>
                    <div id="calendarFullGrid" class="grid grid-cols-7 gap-2"></div>
                </div>
            </section>

            <!-- VIEW PENGATURAN / SISTEM -->
            <section id="view-pengaturan" class="hidden space-y-6">
                <div
                    class="app-card bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm">
                    <div>
                        <h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">Pengaturan Sistem, Tampilan,
                            Notifikasi & Cloud</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Sesuaikan tema aplikasi (Gelap, Terang,
                            Neon Vibrance), izin notifikasi, dan sinkronisasi.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                            class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                            <label class="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                <i data-lucide="palette" class="w-4 h-4 text-pink-500"></i> Tema Tampilan PWA
                            </label>
                            <div class="grid grid-cols-3 gap-2">
                                <button onclick="setThemeMode('dark')" id="btnThemeDark"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Gelap</button>
                                <button onclick="setThemeMode('light')" id="btnThemeLight"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Terang</button>
                                <button onclick="setThemeMode('neon')" id="btnThemeNeon"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Neon
                                    Vibrance</button>
                            </div>
                        </div>

                        <div
                            class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                            <label class="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                <i data-lucide="type" class="w-4 h-4 text-cyan-500"></i> Ukuran Font Aplikasi
                            </label>
                            <div class="grid grid-cols-3 gap-2">
                                <button onclick="setFontSize('small')" id="btnFontSmall"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Kecil</button>
                                <button onclick="setFontSize('medium')" id="btnFontMedium"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Sedang</button>
                                <button onclick="setFontSize('large')" id="btnFontLarge"
                                    class="py-2 px-3 rounded-xl text-xs font-bold border transition">Besar</button>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                            class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                            <div class="flex items-center justify-between">
                                <label class="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                    <i data-lucide="bell-ring" class="w-4 h-4 text-amber-500"></i> Alarm Pengingat (30
                                    Menit)
                                </label>
                                <input type="checkbox" id="alarmEnabledToggle" onchange="toggleAlarmSetting()"
                                    class="w-4 h-4 accent-indigo-600 rounded">
                            </div>
                            <div class="space-y-1">
                                <div class="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                                    <span>Volume Alarm</span>
                                    <span id="alarmVolumeLabel">80%</span>
                                </div>
                                <input type="range" id="alarmVolumeSlider" min="0" max="100" value="80"
                                    oninput="updateAlarmVolume(this.value)" class="w-full accent-indigo-600">
                            </div>
                            <button onclick="playAlarmSound(true)"
                                class="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5">
                                <i data-lucide="volume-2" class="w-4 h-4"></i> Tes Bunyi Alarm Sekarang
                            </button>
                        </div>

                        <!-- KONTROL IZINKAN / AKTIFKAN / NONAKTIFKAN NOTIFIKASI -->
                        <div
                            class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between">
                            <div class="space-y-2">
                                <div class="flex items-center justify-between">
                                    <label
                                        class="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                        <i data-lucide="message-square-dot" class="w-4 h-4 text-emerald-500"></i> Push
                                        Notifikasi PWA
                                    </label>
                                    <span id="notifPermissionStatusBadge"
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">Menunggu
                                        Izin</span>
                                </div>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">Kelola izin sistem browser dan
                                    status aktif/nonaktif notifikasi latar belakang.</p>
                            </div>
                            <div class="grid grid-cols-2 gap-2 pt-2">
                                <button onclick="requestBrowserNotificationPermission()"
                                    class="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 shadow-md">
                                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Izinkan Notif
                                </button>
                                <button onclick="togglePushNotificationStatus()" id="btnTogglePushStatus"
                                    class="py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 shadow-md">
                                    <i data-lucide="power" class="w-3.5 h-3.5"></i> Nonaktifkan
                                </button>
                            </div>
                        </div>
                    </div>

                    <div
                        class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between flex-wrap gap-2">
                        <div>
                            <label class="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                <i data-lucide="cloud" class="w-4 h-4 text-cyan-500"></i> Sinkronisasi Cloud Google
                                Sheets
                            </label>
                            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Semua perubahan data
                                tersimpan dan tersinkron otomatis ke Google Sheets di latar belakang.</p>
                        </div>
                        <span id="syncStatusBadge"
                            class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-500">Tersinkron
                            Otomatis</span>
                    </div>

                    <div
                        class="flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <div>
                            <h4 class="text-sm font-bold text-rose-600">Keluar Sesi Akun</h4>
                            <p class="text-xs text-slate-500">Akhiri sesi saat ini dan kembali ke halaman login.</p>
                        </div>
                        <button onclick="logout()"
                            class="bg-rose-100 dark:bg-rose-950/70 hover:bg-rose-200 text-rose-600 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md">
                            <i data-lucide="log-out" class="w-4 h-4"></i> Keluar Akun
                        </button>
                    </div>
                </div>
            </section>
        </main>
    </div>

    <!-- MODAL DETAIL TANGGAL -->
    <div id="modalDateDetail"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-sm w-full p-5 shadow-2xl text-xs space-y-4 my-auto">
            <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 id="dateDetailTitle" class="text-sm font-bold text-slate-900 dark:text-white">Rangkuman Tanggal</h3>
                <button onclick="closeDateDetailModal()" class="text-slate-400 hover:text-white"><i data-lucide="x"
                        class="w-5 h-5"></i></button>
            </div>
            <div id="dateDetailContent" class="space-y-2 max-h-60 overflow-y-auto custom-scrollbar"></div>
            <button onclick="closeDateDetailModal()"
                class="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl font-bold">Tutup</button>
        </div>
    </div>

    <!-- MODALS NOTULENSI & TANDA TANGAN -->
    <div id="modalSetupManualSign"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md hidden flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto">
            <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2"><i
                        data-lucide="pen-tool" class="w-4 h-4 text-indigo-500"></i> Buat Tanda Tangan Manual</h3>
                <button onclick="closeSetupManualSign()" class="text-slate-400 hover:text-white"><i data-lucide="x"
                        class="w-5 h-5"></i></button>
            </div>
            <div>
                <label class="font-semibold block mb-1">Nama Lengkap Penanda Tangan</label>
                <input type="text" id="setupManualSignerName" placeholder="Masukkan nama..."
                    class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white mb-3">
            </div>
            <div class="bg-white rounded-2xl p-2 border border-slate-300 relative overflow-hidden flex justify-center">
                <canvas id="sigCanvas" width="350" height="130"
                    class="cursor-crosshair w-full touch-none bg-white rounded-xl"></canvas>
            </div>
            <div class="flex justify-between items-center pt-2">
                <button type="button" onclick="clearSignature()"
                    class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-rose-600 font-semibold">Bersihkan</button>
                <div class="flex gap-2">
                    <button type="button" onclick="closeSetupManualSign()"
                        class="px-3 py-2 rounded-xl border border-slate-300">Batal</button>
                    <button type="button" onclick="proceedToNotulensiFormAfterManual()"
                        class="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold">Lanjutkan</button>
                </div>
            </div>
        </div>
    </div>

    <div id="modalSetupQRSign"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md hidden flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-violet-200 dark:border-violet-900/60 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto">
            <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2"><i
                        data-lucide="qr-code" class="w-4 h-4 text-violet-500"></i> Setup QR & Digital Sign</h3>
                <button onclick="closeSetupQRSign()" class="text-slate-400 hover:text-white"><i data-lucide="x"
                        class="w-5 h-5"></i></button>
            </div>
            <div class="space-y-3">
                <div
                    class="bg-slate-50 dark:bg-[#131d38] p-4 rounded-2xl border border-violet-200 dark:border-violet-900/40 text-center space-y-2">
                    <div class="bg-white p-2 rounded-xl inline-block border border-slate-300">
                        <canvas id="qrCodeCanvas" class="w-24 h-24 block mx-auto"></canvas>
                    </div>
                </div>
                <div>
                    <label class="font-semibold block mb-1">Nama Lengkap</label>
                    <input type="text" id="setupQrSignerName" oninput="generateDynamicQR()" placeholder="Nama..."
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div>
                    <label class="font-semibold block mb-1">ID Digital / NIP</label>
                    <input type="text" id="setupQrSignerID" oninput="generateDynamicQR()" placeholder="ID Unik"
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
            </div>
            <div class="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="button" onclick="closeSetupQRSign()"
                    class="px-3 py-2 rounded-xl border border-slate-300">Batal</button>
                <button type="button" onclick="proceedToNotulensiFormAfterQR()"
                    class="px-4 py-2 rounded-xl bg-violet-600 text-white font-bold">Simpan & Lanjutkan</button>
            </div>
        </div>
    </div>

    <div id="modalSelectSignType"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl text-xs space-y-4 my-auto text-center">
            <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-1">Pilih Metode Tanda Tangan</h3>
            <div class="space-y-3">
                <button onclick="selectSignTypeManual()"
                    class="w-full p-3 bg-slate-50 dark:bg-[#131d38] hover:bg-slate-100 border border-slate-200 rounded-2xl text-slate-900 dark:text-white font-bold flex items-center justify-center gap-2">
                    <i data-lucide="pen-tool" class="w-4 h-4 text-indigo-500"></i> Tanda Tangan Manual
                </button>
                <button onclick="selectSignTypeQR()"
                    class="w-full p-3 bg-slate-50 dark:bg-[#131d38] hover:bg-slate-100 border border-violet-200 rounded-2xl text-slate-900 dark:text-white font-bold flex items-center justify-center gap-2">
                    <i data-lucide="qr-code" class="w-4 h-4 text-violet-500"></i> Tanda Tangan QR & Digital
                </button>
            </div>
            <button onclick="document.getElementById('modalSelectSignType').classList.add('hidden')"
                class="text-slate-400 pt-2 text-[11px]">Batal</button>
        </div>
    </div>

    <div id="modalNotulensi"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4 overflow-y-auto">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h3 id="notulensiModalHeader" class="text-base font-bold text-slate-900 dark:text-white mb-2">Buat Notulensi
            </h3>
            <form onsubmit="saveNotulensi(event)" class="space-y-3">
                <input type="hidden" id="notulensiId">
                <div><label class="font-semibold block mb-1">Judul Rapat</label><input type="text" id="notulensiJudul"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Tanggal</label><input type="date" id="notulensiTanggal"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Pembahasan</label><textarea id="notulensiPembahasan"
                        rows="4" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white resize-none"></textarea>
                </div>
                <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeNotulensiModal()"
                        class="px-4 py-2 rounded-xl border border-slate-300">Batal</button><button type="submit"
                        class="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold">Simpan</button></div>
            </form>
        </div>
    </div>

    <div id="modalAgenda"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4 overflow-y-auto">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto">
            <h3 id="agendaModalHeader" class="text-base font-bold text-slate-900 dark:text-white mb-2">Tambah / Edit
                Agenda</h3>
            <form onsubmit="saveAgenda(event)" class="space-y-3">
                <input type="hidden" id="agendaId">
                <div><label class="font-semibold block mb-1">Nama Agenda</label><input type="text" id="agendaNama"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Lokasi</label><input type="text" id="agendaLokasi" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="font-semibold block mb-1">Kriteria</label><select id="agendaKriteria"
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                            <option value="Umum">Umum</option>
                            <option value="Khusus">Khusus</option>
                            <option value="Tugas">Tugas</option>
                        </select></div>
                    <div><label class="font-semibold block mb-1">Status</label><select id="agendaStatus"
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                            <option value="Belum Terlaksana">Belum Terlaksana</option>
                            <option value="Terlaksana">Terlaksana</option>
                        </select></div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="font-semibold block mb-1">Tanggal</label><input type="date" id="agendaTanggal"
                            required
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                    </div>
                    <div><label class="font-semibold block mb-1">Jam</label><input type="time" id="agendaJam" required
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                    </div>
                </div>
                <div>
                    <label class="font-semibold block mb-1">Durasi (Jam)</label>
                    <input type="number" step="0.1" id="agendaDurasi" placeholder="1.5"
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div>
                    <label class="font-semibold block mb-1">File Undangan / Surat (Maks 2 MB)</label>
                    <div id="agendaExistingFileInfo" class="text-[11px] text-pink-400 mb-1 hidden"></div>
                    <input type="file" id="agendaFile" accept=".pdf,.doc,.docx,.jpg,.png"
                        class="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100">
                </div>
                <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeAgendaModal()"
                        class="px-4 py-2 rounded-xl border border-slate-300">Batal</button><button type="submit"
                        class="px-4 py-2 rounded-xl bg-pink-600 text-white font-bold">Simpan</button></div>
            </form>
        </div>
    </div>

    <div id="modalTugas"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4 overflow-y-auto">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto">
            <h3 id="tugasModalHeader" class="text-base font-bold text-slate-900 dark:text-white mb-2">Tambah / Edit
                Tugas</h3>
            <form onsubmit="saveTugas(event)" class="space-y-3">
                <input type="hidden" id="tugasId">
                <div><label class="font-semibold block mb-1">Nama Tugas</label><input type="text" id="tugasNama"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Dosen Pengampu</label><input type="text" id="tugasDosen"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Deadline</label><input type="datetime-local"
                        id="tugasDeadline" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="font-semibold block mb-1">Pengerjaan</label><select id="tugasPengerjaan"
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                            <option value="Belum dikerjakan">Belum dikerjakan</option>
                            <option value="Dalam proses">Dalam proses</option>
                            <option value="Selesai">Selesai</option>
                        </select></div>
                    <div><label class="font-semibold block mb-1">Status</label><select id="tugasStatus"
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                            <option value="Belum Terkumpul">Belum Terkumpul</option>
                            <option value="Terkumpul">Terkumpul</option>
                        </select></div>
                </div>
                <div>
                    <label class="font-semibold block mb-1">Rangkuman Catatan</label>
                    <textarea id="tugasCatatan" rows="3" placeholder="Catatan ringkas..."
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white resize-none"></textarea>
                </div>
                <div>
                    <label class="font-semibold block mb-1">File Tugas (Maks 2 MB)</label>
                    <div id="tugasExistingFileInfo" class="text-[11px] text-amber-400 mb-1 hidden"></div>
                    <input type="file" id="tugasFile" accept=".pdf,.doc,.docx,.zip,.jpg,.png"
                        class="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100">
                </div>
                <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeTugasModal()"
                        class="px-4 py-2 rounded-xl border border-slate-300">Batal</button><button type="submit"
                        class="px-4 py-2 rounded-xl bg-amber-600 text-white font-bold">Simpan</button></div>
            </form>
        </div>
    </div>

    <div id="modalJadwal"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4 overflow-y-auto">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs space-y-4 my-auto">
            <h3 id="jadwalModalHeader" class="text-base font-bold text-slate-900 dark:text-white mb-2">Tambah / Edit
                Jadwal</h3>
            <form onsubmit="saveJadwal(event)" class="space-y-3">
                <input type="hidden" id="jadwalId">
                <div><label class="font-semibold block mb-1">Hari</label><select id="jadwalHari"
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                        <option value="Senin">Senin</option>
                        <option value="Selasa">Selasa</option>
                        <option value="Rabu">Rabu</option>
                        <option value="Kamis">Kamis</option>
                        <option value="Jumat">Jumat</option>
                        <option value="Sabtu">Sabtu</option>
                        <option value="Minggu">Minggu</option>
                    </select></div>
                <div><label class="font-semibold block mb-1">Mata Kuliah</label><input type="text" id="jadwalMatkul"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="font-semibold block mb-1">Ruangan</label><input type="text" id="jadwalRuang"
                            required
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                    </div>
                    <div><label class="font-semibold block mb-1">Jam</label><input type="text" id="jadwalJam" required
                            class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                    </div>
                </div>
                <div><label class="font-semibold block mb-1">Dosen Pengampu</label><input type="text" id="jadwalDosen"
                        required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeJadwalModal()"
                        class="px-4 py-2 rounded-xl border border-slate-300">Batal</button><button type="submit"
                        class="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold">Simpan</button></div>
            </form>
        </div>
    </div>

    <div id="modalFinance"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm hidden flex items-center justify-center p-4 overflow-y-auto">
        <div
            class="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-xs my-auto">
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-4">Catat Transaksi Keuangan</h3>
            <form onsubmit="saveFinance(event)" class="space-y-3">
                <div><label class="font-semibold block mb-1">Jenis</label><select id="finType"
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                        <option value="Pemasukan">Pemasukan (+)</option>
                        <option value="Pengeluaran">Pengeluaran (-)</option>
                    </select></div>
                <div><label class="font-semibold block mb-1">Keterangan</label><input type="text" id="finDesc" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Jumlah (Rp)</label><input type="number" id="finAmount"
                        min="0" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div><label class="font-semibold block mb-1">Tanggal</label><input type="date" id="finDate" required
                        class="w-full bg-slate-50 dark:bg-[#131d38] border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-white">
                </div>
                <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeFinanceModal()"
                        class="px-4 py-2 rounded-xl border border-slate-300">Batal</button><button type="submit"
                        class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold">Simpan</button></div>
            </form>
        </div>
    </div>

    <!-- APP SCRIPT LOGIC -->
    <script>
        const DB_KEY = 'MYJADWAL_DATA_FINAL_PWA_V8';
        const DEFAULT_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx6Fnolp-JcJHy5n-mvca42JzC7F6Nr4I2E857psoiIVxCMmdK-qRKzn6yRh-0fFXOnzw/exec';
        const VALID_USER = 'TommyBantul';
        const VALID_PASS = 'TommyData';
        const SHARED_WORKSPACE_ID = 'MJ-849201';

        // IndexedDB untuk Lampiran File Agenda dan Tugas secara Persisten
        const IDB_NAME = 'MyJadwalFileDB';
        const IDB_STORE = 'attachments';
        function openFileDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(IDB_NAME, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
                };
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => reject(e.target.error);
            });
        }
        async function saveFileToIDB(id, fileObj) {
            try {
                const db = await openFileDB();
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(IDB_STORE, 'readwrite');
                    const store = tx.objectStore(IDB_STORE);
                    store.put(fileObj, id);
                    tx.oncomplete = () => resolve(true);
                    tx.onerror = () => reject(tx.error);
                });
            } catch (e) { console.error(e); }
        }
        async function getFileFromIDB(id) {
            try {
                const db = await openFileDB();
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(IDB_STORE, 'readonly');
                    const store = tx.objectStore(IDB_STORE);
                    const req = store.get(id);
                    req.onsuccess = () => resolve(req.result);
                    req.onerror = () => reject(req.error);
                });
            } catch (e) { return null; }
        }
        async function deleteFileFromIDB(id) {
            try {
                const db = await openFileDB();
                return new Promise((resolve, reject) => {
                    const tx = db.transaction(IDB_STORE, 'readwrite');
                    const store = tx.objectStore(IDB_STORE);
                    store.delete(id);
                    tx.oncomplete = () => resolve(true);
                    tx.onerror = () => reject(tx.error);
                });
            } catch (e) { }
        }

        async function downloadAttachment(id, defaultName) {
            const file = await getFileFromIDB(id);
            if (!file) { showToast("File lampiran tidak ditemukan di penyimpanan lokal.", "error"); return; }
            const url = URL.createObjectURL(file);
            const a = document.createElement('a');
            a.href = url;
            a.download = defaultName || 'Lampiran';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast("Mengunduh lampiran...", "success");
        }

        let appState = {
            currentUser: null,
            agendas: [],
            tasks: [],
            notulensi: [],
            finances: [],
            schedules: [],
            settings: {
                themeMode: 'dark',
                fontSize: 'medium',
                alarmEnabled: true,
                alarmVolume: 80,
                pushNotifEnabled: true,
                sheetsApiUrl: DEFAULT_APPS_SCRIPT_URL
            }
        };

        let currentCalendarDate = new Date(); currentCalendarDate.setDate(1);
        let dashCalendarDate = new Date(); dashCalendarDate.setDate(1);
        let activeSignType = null;
        let currentTempSignature = null;
        let currentTempSignerName = '';
        let currentTempSignerID = '';
        let currentTempQrImage = null;
        let canvas, ctx, isDrawing = false;
        let deferredPrompt = null;
        let notifiedEvents = new Set();

        window.onload = function () {
            lucide.createIcons();
            loadState();
            appState.settings.sheetsApiUrl = DEFAULT_APPS_SCRIPT_URL;

            applyTheme();
            applyFontSize();
            syncSettingsUI();
            startClockAndReminders();
            initSignatureCanvas();
            registerServiceWorker();

            window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                deferredPrompt = e;
                const installBtn = document.getElementById('headerInstallBtn');
                if (installBtn) installBtn.classList.remove('hidden');
            });

            if (appState.currentUser && (appState.currentUser.username || appState.currentUser.isGuest)) {
                document.getElementById('authScreen').classList.add('hidden');
                document.getElementById('mainApp').classList.remove('hidden');
                setupUserUI();
                renderAll();
                syncFromGoogleSheets(false);
            } else {
                document.getElementById('authScreen').classList.remove('hidden');
                document.getElementById('mainApp').classList.add('hidden');
            }
        };

        function registerServiceWorker() {
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('./sw.js')
                    .then(() => console.log("Service Worker terdaftar."))
                    .catch((err) => console.log("SW gagal:", err));
            }
        }

        function installPWAApp() {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        showToast("Aplikasi PWA berhasil diinstal!", "success");
                    }
                    deferredPrompt = null;
                });
            } else {
                showToast("PWA sudah terinstal atau gunakan menu 'Add to Home Screen'.", "info");
            }
        }

        function initSignatureCanvas() {
            canvas = document.getElementById('sigCanvas');
            if (!canvas) return;
            ctx = canvas.getContext('2d');
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2.5;
            ctx.lineCap = 'round';

            const getPos = (e) => {
                const rect = canvas.getBoundingClientRect();
                const scaleX = canvas.width / rect.width;
                const scaleY = canvas.height / rect.height;
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
            };

            const startDraw = (e) => { isDrawing = true; const pos = getPos(e); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); e.preventDefault(); };
            const draw = (e) => { if (!isDrawing) return; const pos = getPos(e); ctx.lineTo(pos.x, pos.y); ctx.stroke(); e.preventDefault(); };
            const stopDraw = () => { isDrawing = false; };

            canvas.addEventListener('mousedown', startDraw);
            canvas.addEventListener('mousemove', draw);
            window.addEventListener('mouseup', stopDraw);
            canvas.addEventListener('touchstart', startDraw, { passive: false });
            canvas.addEventListener('touchmove', draw, { passive: false });
            canvas.addEventListener('touchend', stopDraw);
        }

        function clearSignature() { if (ctx && canvas) { ctx.clearRect(0, 0, canvas.width, canvas.height); } }

        function createQRDataURL(name, uniqueId, timestamp) {
            const safeName = name || 'MyJadwal User';
            const safeId = uniqueId || 'AUTH-001';
            const qrDataString = `SAH_DIGITAL|Nama:${safeName}|ID:${safeId}|Waktu:${timestamp || new Date().toISOString()}`;
            if (typeof QRious !== 'undefined') {
                const offscreenCanvas = document.createElement('canvas');
                const qr = new QRious({ element: offscreenCanvas, value: qrDataString, size: 200, level: 'H', background: '#ffffff', foreground: '#0f172a' });
                return qr.toDataURL('image/png');
            }
            return '';
        }

        function openSelectSignModalForNew() { document.getElementById('modalSelectSignType').classList.remove('hidden'); }
        function selectSignTypeManual() {
            document.getElementById('modalSelectSignType').classList.add('hidden');
            activeSignType = 'manual';
            clearSignature();
            document.getElementById('setupManualSignerName').value = appState.currentUser ? appState.currentUser.name : '';
            document.getElementById('modalSetupManualSign').classList.remove('hidden');
        }
        function closeSetupManualSign() { document.getElementById('modalSetupManualSign').classList.add('hidden'); }
        function proceedToNotulensiFormAfterManual() {
            const signerName = document.getElementById('setupManualSignerName').value.trim();
            if (!signerName) { showToast("Mohon masukkan nama penanda tangan!", "error"); return; }
            currentTempSignerName = signerName;
            currentTempSignature = canvas.toDataURL('image/png');
            currentTempQrImage = null;
            closeSetupManualSign();
            openNotulensiFormModal();
        }

        function selectSignTypeQR() {
            document.getElementById('modalSelectSignType').classList.add('hidden');
            activeSignType = 'qr';
            document.getElementById('setupQrSignerName').value = appState.currentUser ? appState.currentUser.name : '';
            document.getElementById('setupQrSignerID').value = appState.currentUser ? appState.currentUser.accessId : SHARED_WORKSPACE_ID;
            document.getElementById('modalSetupQRSign').classList.remove('hidden');
            generateDynamicQR();
        }
        function closeSetupQRSign() { document.getElementById('modalSetupQRSign').classList.add('hidden'); }
        function generateDynamicQR() {
            const name = document.getElementById('setupQrSignerName').value.trim() || 'MyJadwal User';
            const uniqueId = document.getElementById('setupQrSignerID').value.trim() || 'AUTH-001';
            const qrCanvas = document.getElementById('qrCodeCanvas');
            if (qrCanvas && typeof QRious !== 'undefined') {
                const qr = new QRious({ element: qrCanvas, value: `SAH_DIGITAL|Nama:${name}|ID:${uniqueId}`, size: 140, level: 'H' });
                currentTempQrImage = qr.toDataURL('image/png');
            }
        }
        function proceedToNotulensiFormAfterQR() {
            const name = document.getElementById('setupQrSignerName').value.trim();
            const phoneId = document.getElementById('setupQrSignerID').value.trim();
            if (!name || !phoneId) { showToast("Mohon lengkapi Nama dan ID Digital!", "error"); return; }
            currentTempSignerName = name;
            currentTempSignerID = phoneId;
            currentTempQrImage = createQRDataURL(name, phoneId, new Date().toISOString());
            currentTempSignature = null;
            closeSetupQRSign();
            openNotulensiFormModal();
        }

        function openNotulensiFormModal(editId = null) {
            const form = document.querySelector('#modalNotulensi form');
            if (form) form.reset();
            document.getElementById('notulensiId').value = '';
            if (editId) {
                const n = appState.notulensi.find(x => x.id === editId);
                if (n) {
                    document.getElementById('notulensiModalHeader').innerText = "Edit Notulensi";
                    document.getElementById('notulensiId').value = n.id;
                    document.getElementById('notulensiJudul').value = n.judul;
                    document.getElementById('notulensiTanggal').value = n.tanggal;
                    document.getElementById('notulensiPembahasan').value = n.pembahasan;
                }
            } else {
                document.getElementById('notulensiModalHeader').innerText = "Buat Notulensi Baru";
                document.getElementById('notulensiTanggal').value = new Date().toISOString().split('T')[0];
            }
            document.getElementById('modalNotulensi').classList.remove('hidden');
        }
        function closeNotulensiModal() { document.getElementById('modalNotulensi').classList.add('hidden'); }

        function saveNotulensi(e) {
            e.preventDefault();
            if (appState.currentUser && appState.currentUser.isGuest) { showToast("Akses Tamu tidak diizinkan.", "error"); return; }
            const id = document.getElementById('notulensiId').value;
            const judul = document.getElementById('notulensiJudul').value.trim();
            const tanggal = document.getElementById('notulensiTanggal').value;
            const pembahasan = document.getElementById('notulensiPembahasan').value.trim();

            if (id) {
                const idx = appState.notulensi.findIndex(n => n.id === id);
                if (idx !== -1) {
                    // Pertahankan tanda tangan / QR lama jika tidak ada setup baru
                    appState.notulensi[idx] = {
                        ...appState.notulensi[idx],
                        judul,
                        tanggal,
                        pembahasan,
                        signature: currentTempSignature || appState.notulensi[idx].signature,
                        qrImageData: currentTempQrImage || appState.notulensi[idx].qrImageData,
                        signerName: currentTempSignerName || appState.notulensi[idx].signerName,
                        signerID: currentTempSignerID || appState.notulensi[idx].signerID
                    };
                }
                showToast("Notulensi diperbarui!", "success");
            } else {
                appState.notulensi.push({
                    id: 'NOT-' + Date.now(), judul, tanggal, pembahasan,
                    signType: activeSignType || 'qr', signature: currentTempSignature,
                    signerName: currentTempSignerName, signerID: currentTempSignerID, qrImageData: currentTempQrImage
                });
                showToast("Notulensi disimpan!", "success");
            }
            currentTempSignature = null;
            currentTempQrImage = null;
            saveState(); closeNotulensiModal(); renderAll();
        }

        function deleteNotulensi(id) {
            if (appState.currentUser && appState.currentUser.isGuest) return;
            if (confirm("Hapus notulensi ini?")) {
                appState.notulensi = appState.notulensi.filter(n => n.id !== id);
                saveState(); renderAll(); showToast("Notulensi dihapus.", "info");
            }
        }

        // PERBAIKAN PAGINATION & FOOTER PDF NOTULENSI MULTI-HALAMAN
        function downloadDirectPDF(id) {
            const notul = appState.notulensi.find(n => n.id === id);
            if (!notul) return;
            showToast("Membuat PDF Formal...", "info");

            const dateObj = new Date(notul.tanggal || Date.now());
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDateStr = dateObj.toLocaleDateString('id-ID', options);

            const pdfContainer = document.createElement('div');
            // Lebar kontainer dibuat 700px agar aman dari batas margin cetak A4 dan tidak terpotong ke samping
            pdfContainer.style.width = '700px';
            pdfContainer.style.padding = '30px';
            pdfContainer.style.background = '#ffffff';
            pdfContainer.style.color = '#000000';
            pdfContainer.style.fontFamily = 'Arial, sans-serif';
            pdfContainer.style.fontSize = '12px';
            pdfContainer.style.boxSizing = 'border-box';

            pdfContainer.innerHTML = `
        <div style="border-bottom: 3px double #000; padding-bottom: 12px; margin-bottom: 20px; text-align: center;">
            <h2 style="margin: 0; font-size: 16px; text-transform: uppercase; font-weight: bold;">NOTULENSI RAPAT RESMI</h2>
            <p style="margin: 4px 0 0 0; font-size: 12px; color: #555;">MyJadwal PWA Workspace Akademik & Organisasi</p>
        </div>
        <div style="margin-bottom: 15px;">
            <table style="width: 100%; font-size: 12px; margin-bottom: 10px; border-collapse: collapse;">
                <tr>
                    <td style="width: 120px; font-weight: bold; padding: 3px 0;">Topik Rapat</td>
                    <td style="padding: 3px 0;">: ${notul.judul}</td>
                </tr>
                <tr>
                    <td style="font-weight: bold; padding: 3px 0;">Hari / Tanggal</td>
                    <td style="padding: 3px 0;">: ${formattedDateStr}</td>
                </tr>
            </table>
        </div>
        <div style="margin-bottom: 25px;">
            <h4 style="font-size: 12px; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-bottom: 8px; font-weight: bold;">PEMBAHASAN RAPAT:</h4>
            <div style="line-height: 1.5; text-align: justify; white-space: pre-wrap; word-break: break-word;">${notul.pembahasan}</div>
        </div>
        <!-- Blok Tanda Tangan menggunakan pembungkus yang aman dari page-break -->
        <div style="margin-top: 30px; page-break-inside: avoid; width: 100%;">
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="width: 380px; vertical-align: bottom; font-size: 10px; font-style: italic; color: #444; padding-right: 15px;">
                        Dokumen ini asli dan terverifikasi secara digital melalui sistem MyJadwal PWA.
                    </td>
                    <td style="width: 260px; text-align: right; vertical-align: top;">
                        <p style="margin: 0 0 2px 0; font-size: 11px;">${formattedDateStr}</p>
                        <p style="margin: 0 0 4px 0; font-weight: bold; font-size: 11px;">Disahkan oleh,</p>
                        <div style="margin: 4px 0; min-height: 50px;">
                            ${notul.signature ? `<img src="${notul.signature}" style="height: 45px; max-width: 130px; display: block; margin-left: auto;" />` : ''}
                            ${notul.qrImageData ? `<img src="${notul.qrImageData}" style="width: 55px; height: 55px; display: block; margin-left: auto; margin-top: 3px;" />` : ''}
                        </div>
                        <p style="margin: 0; font-weight: bold; text-decoration: underline; font-size: 11px;">${notul.signerName || 'Pimpinan Rapat'}</p>
                        ${notul.signerID ? `<p style="margin: 1px 0 0 0; font-size: 9px; color: #555;">ID: ${notul.signerID}</p>` : ''}
                    </td>
                </tr>
            </table>
        </div>
    `;

            document.body.appendChild(pdfContainer);

            const opt = {
                margin: 10,
                filename: `Notulensi_${notul.judul.replace(/\s+/g, '_')}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, logging: false },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().from(pdfContainer).set(opt).save().then(() => {
                document.body.removeChild(pdfContainer);
                showToast("PDF berhasil diunduh!", "success");
            }).catch(err => {
                document.body.removeChild(pdfContainer);
                showToast("Gagal menghasilkan PDF.", "error");
            });
        }

        function loadState() {
            const saved = localStorage.getItem(DB_KEY);
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    appState = {
                        ...appState,
                        ...parsed,
                        settings: { ...appState.settings, ...(parsed.settings || {}), sheetsApiUrl: DEFAULT_APPS_SCRIPT_URL }
                    };
                } catch (e) { }
            }
        }

        let syncTimeout = null;
        function saveState(skipCloud = false) {
            localStorage.setItem(DB_KEY, JSON.stringify(appState));
            if (!skipCloud && DEFAULT_APPS_SCRIPT_URL) {
                clearTimeout(syncTimeout);
                syncTimeout = setTimeout(() => { autoSyncToGoogleSheets(); }, 800);
            }
        }

        async function autoSyncToGoogleSheets() {
            const url = DEFAULT_APPS_SCRIPT_URL;
            if (!url) return;
            const badge = document.getElementById('syncStatusBadge');
            if (badge) badge.innerText = "Menyinkronkan...";
            const payload = {
                action: 'saveData',
                workspaceId: SHARED_WORKSPACE_ID,
                data: {
                    agendas: appState.agendas,
                    tasks: appState.tasks,
                    notulensi: appState.notulensi,
                    finances: appState.finances,
                    schedules: appState.schedules
                }
            };
            try {
                await fetch(url, {
                    method: 'POST',
                    mode: 'cors',
                    credentials: 'omit',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });
                if (badge) badge.innerText = "Tersinkron Otomatis";
            } catch (err) {
                try {
                    await fetch(url, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify(payload)
                    });
                    if (badge) badge.innerText = "Tersinkron Otomatis";
                } catch (e) {
                    if (badge) badge.innerText = "Mode Offline (Lokal)";
                }
            }
        }

        let editingAgendaId = null;
        function openAgendaModal(editId = null) {
            const form = document.querySelector('#modalAgenda form');
            if (form) form.reset();
            editingAgendaId = editId;
            document.getElementById('agendaId').value = '';
            const infoDiv = document.getElementById('agendaExistingFileInfo');
            if (infoDiv) { infoDiv.innerText = ''; infoDiv.classList.add('hidden'); }

            if (editId) {
                const ag = appState.agendas.find(a => a.id === editId);
                if (ag) {
                    document.getElementById('agendaModalHeader').innerText = "Edit Agenda";
                    document.getElementById('agendaId').value = ag.id;
                    document.getElementById('agendaNama').value = ag.nama;
                    document.getElementById('agendaLokasi').value = ag.lokasi;
                    document.getElementById('agendaKriteria').value = ag.kriteria;
                    document.getElementById('agendaStatus').value = ag.status;
                    document.getElementById('agendaTanggal').value = ag.tanggal;
                    document.getElementById('agendaJam').value = ag.jam;
                    document.getElementById('agendaDurasi').value = ag.durasi || '';
                    if (ag.attachmentName && infoDiv) {
                        infoDiv.innerText = `Lampiran aktif: ${ag.attachmentName}`;
                        infoDiv.classList.remove('hidden');
                    }
                }
            } else {
                document.getElementById('agendaModalHeader').innerText = "Tambah Agenda";
                document.getElementById('agendaTanggal').value = new Date().toISOString().split('T')[0];
            }
            document.getElementById('modalAgenda').classList.remove('hidden');
        }
        function closeAgendaModal() { document.getElementById('modalAgenda').classList.add('hidden'); editingAgendaId = null; }

        async function saveAgenda(e) {
            e.preventDefault();
            if (appState.currentUser && appState.currentUser.isGuest) { showToast("Akses Tamu dibatasi.", "error"); return; }

            const fileInput = document.getElementById('agendaFile');
            let attachmentId = null;
            let attachmentName = null;
            let attachmentType = null;
            let attachmentSize = null;

            if (editingAgendaId) {
                const existingAg = appState.agendas.find(a => a.id === editingAgendaId);
                if (existingAg) {
                    attachmentId = existingAg.attachmentId || null;
                    attachmentName = existingAg.attachmentName || null;
                    attachmentType = existingAg.attachmentType || null;
                    attachmentSize = existingAg.attachmentSize || null;
                }
            }

            if (fileInput.files.length > 0) {
                const file = fileInput.files[0];
                if (file.size > 2 * 1024 * 1024) {
                    showToast("Ukuran file melebihi batas 2 MB!", "error");
                    return;
                }
                attachmentId = 'FILE-AG-' + Date.now();
                attachmentName = file.name;
                attachmentType = file.type;
                attachmentSize = file.size;
                await saveFileToIDB(attachmentId, file);
            }

            const id = document.getElementById('agendaId').value;
            const nama = document.getElementById('agendaNama').value;
            const lokasi = document.getElementById('agendaLokasi').value;
            const kriteria = document.getElementById('agendaKriteria').value;
            const status = document.getElementById('agendaStatus').value;
            const tanggal = document.getElementById('agendaTanggal').value;
            const jam = document.getElementById('agendaJam').value;
            const durasi = parseFloat(document.getElementById('agendaDurasi').value) || 1.0;

            if (id) {
                const idx = appState.agendas.findIndex(a => a.id === id);
                if (idx !== -1) {
                    appState.agendas[idx] = {
                        ...appState.agendas[idx],
                        nama, lokasi, kriteria, status, tanggal, jam, durasi,
                        attachmentId, attachmentName, attachmentType, attachmentSize
                    };
                }
            } else {
                appState.agendas.push({
                    id: 'AG-' + Date.now(),
                    nama, lokasi, kriteria, status, tanggal, jam, durasi,
                    attachmentId, attachmentName, attachmentType, attachmentSize
                });
            }
            saveState(); closeAgendaModal(); renderAll(); showToast("Agenda disimpan", "success");
        }

        function quickUpdateAgenda(id, field, value) {
            if (appState.currentUser && appState.currentUser.isGuest) { showToast("Mode Tamu tidak dapat mengubah status.", "error"); renderAgendaGrid(); return; }
            const idx = appState.agendas.findIndex(a => a.id === id);
            if (idx !== -1) {
                appState.agendas[idx][field] = value;
                saveState(); renderDashboard();
                showToast(`Agenda diperbarui (${value})`, "success");
            }
        }

        function deleteAgenda(id) {
            if (appState.currentUser && appState.currentUser.isGuest) return;
            const ag = appState.agendas.find(a => a.id === id);
            if (ag && ag.attachmentId) {
                deleteFileFromIDB(ag.attachmentId);
            }
            appState.agendas = appState.agendas.filter(a => a.id !== id);
            saveState(); renderAll(); showToast("Agenda dihapus", "info");
        }

        let editingTugasId = null;
        function openTugasModal(editId = null) {
            const form = document.querySelector('#modalTugas form');
            if (form) form.reset();
            editingTugasId = editId;
            document.getElementById('tugasId').value = '';
            const infoDiv = document.getElementById('tugasExistingFileInfo');
            if (infoDiv) { infoDiv.innerText = ''; infoDiv.classList.add('hidden'); }

            if (editId) {
                const t = appState.tasks.find(x => x.id === editId);
                if (t) {
                    document.getElementById('tugasModalHeader').innerText = "Edit Tugas";
                    document.getElementById('tugasId').value = t.id;
                    document.getElementById('tugasNama').value = t.nama;
                    document.getElementById('tugasDosen').value = t.dosen;
                    document.getElementById('tugasDeadline').value = t.deadline;
                    document.getElementById('tugasPengerjaan').value = t.pengerjaan;
                    document.getElementById('tugasStatus').value = t.status;
                    document.getElementById('tugasCatatan').value = t.catatan || '';
                    if (t.attachmentName && infoDiv) {
                        infoDiv.innerText = `Lampiran aktif: ${t.attachmentName}`;
                        infoDiv.classList.remove('hidden');
                    }
                }
            } else {
                document.getElementById('tugasModalHeader').innerText = "Tambah Tugas";
            }
            document.getElementById('modalTugas').classList.remove('hidden');
        }
        function closeTugasModal() { document.getElementById('modalTugas').classList.add('hidden'); editingTugasId = null; }

        async function saveTugas(e) {
            e.preventDefault();
            if (appState.currentUser && appState.currentUser.isGuest) { showToast("Akses Tamu dibatasi.", "error"); return; }

            const fileInput = document.getElementById('tugasFile');
            let attachmentId = null;
            let attachmentName = null;
            let attachmentType = null;
            let attachmentSize = null;

            if (editingTugasId) {
                const existingTk = appState.tasks.find(t => t.id === editingTugasId);
                if (existingTk) {
                    attachmentId = existingTk.attachmentId || null;
                    attachmentName = existingTk.attachmentName || null;
                    attachmentType = existingTk.attachmentType || null;
                    attachmentSize = existingTk.attachmentSize || null;
                }
            }

            if (fileInput.files.length > 0) {
                const file = fileInput.files[0];
                if (file.size > 2 * 1024 * 1024) {
                    showToast("Ukuran file melebihi batas 2 MB!", "error");
                    return;
                }
                attachmentId = 'FILE-TG-' + Date.now();
                attachmentName = file.name;
                attachmentType = file.type;
                attachmentSize = file.size;
                await saveFileToIDB(attachmentId, file);
            }

            const id = document.getElementById('tugasId').value;
            const nama = document.getElementById('tugasNama').value;
            const dosen = document.getElementById('tugasDosen').value;
            const deadline = document.getElementById('tugasDeadline').value;
            const pengerjaan = document.getElementById('tugasPengerjaan').value;
            const status = document.getElementById('tugasStatus').value;
            const catatan = document.getElementById('tugasCatatan').value;

            if (id) {
                const idx = appState.tasks.findIndex(t => t.id === id);
                if (idx !== -1) {
                    appState.tasks[idx] = {
                        ...appState.tasks[idx],
                        nama, dosen, deadline, pengerjaan, status, catatan,
                        attachmentId, attachmentName, attachmentType, attachmentSize
                    };
                }
            } else {
                appState.tasks.push({
                    id: 'TG-' + Date.now(),
                    nama, dosen, deadline, pengerjaan, status, catatan,
                    attachmentId, attachmentName, attachmentType, attachmentSize
                });
            }
            saveState(); closeTugasModal(); renderAll(); showToast("Tugas disimpan", "success");
        }

        function quickUpdateTugas(id, field, value) {
            if (appState.currentUser && appState.currentUser.isGuest) { showToast("Mode Tamu tidak dapat mengubah status.", "error"); renderTugasGrid(); return; }
            const idx = appState.tasks.findIndex(t => t.id === id);
            if (idx !== -1) {
                appState.tasks[idx][field] = value;
                saveState(); renderDashboard();
                showToast(`Status tugas diperbarui (${value})`, "success");
            }
        }

        function deleteTugas(id) {
            if (appState.currentUser && appState.currentUser.isGuest) return;
            const tk = appState.tasks.find(t => t.id === id);
            if (tk && tk.attachmentId) {
                deleteFileFromIDB(tk.attachmentId);
            }
            appState.tasks = appState.tasks.filter(t => t.id !== id);
            saveState(); renderAll(); showToast("Tugas dihapus", "info");
        }

        function openJadwalModal(editId = null) {
            const form = document.querySelector('#modalJadwal form');
            if (form) form.reset();
            document.getElementById('jadwalId').value = '';
            if (editId) {
                const s = appState.schedules.find(x => x.id === editId);
                if (s) {
                    document.getElementById('jadwalModalHeader').innerText = "Edit Jadwal Kuliah";
                    document.getElementById('jadwalId').value = s.id;
                    document.getElementById('jadwalHari').value = s.hari;
                    document.getElementById('jadwalMatkul').value = s.matkul;
                    document.getElementById('jadwalRuang').value = s.ruang;
                    document.getElementById('jadwalJam').value = s.jam;
                    document.getElementById('jadwalDosen').value = s.dosen;
                }
            } else {
                document.getElementById('jadwalModalHeader').innerText = "Tambah Jadwal Kuliah";
            }
            document.getElementById('modalJadwal').classList.remove('hidden');
        }
        function closeJadwalModal() { document.getElementById('modalJadwal').classList.add('hidden'); }
        function saveJadwal(e) {
            e.preventDefault();
            if (appState.currentUser && appState.currentUser.isGuest) return;
            const id = document.getElementById('jadwalId').value;
            const hari = document.getElementById('jadwalHari').value;
            const matkul = document.getElementById('jadwalMatkul').value;
            const ruang = document.getElementById('jadwalRuang').value;
            const jam = document.getElementById('jadwalJam').value;
            const dosen = document.getElementById('jadwalDosen').value;

            if (id) {
                const idx = appState.schedules.findIndex(s => s.id === id);
                if (idx !== -1) appState.schedules[idx] = { id, hari, matkul, ruang, jam, dosen };
            } else {
                appState.schedules.push({ id: 'SCH-' + Date.now(), hari, matkul, ruang, jam, dosen });
            }
            saveState(); closeJadwalModal(); renderAll(); showToast("Jadwal disimpan", "success");
        }
        function deleteJadwal(id) {
            if (appState.currentUser && appState.currentUser.isGuest) return;
            appState.schedules = appState.schedules.filter(s => s.id !== id);
            saveState(); renderAll(); showToast("Jadwal dihapus", "info");
        }

        function openFinanceModal() { document.getElementById('modalFinance').classList.remove('hidden'); }
        function closeFinanceModal() { document.getElementById('modalFinance').classList.add('hidden'); }
        function saveFinance(e) {
            e.preventDefault();
            if (appState.currentUser && appState.currentUser.isGuest) return;
            const desc = document.getElementById('finDesc').value;
            const amount = parseFloat(document.getElementById('finAmount').value);
            const type = document.getElementById('finType').value;
            const date = document.getElementById('finDate').value;
            appState.finances.push({ id: 'FIN-' + Date.now(), type, desc, amount, date });
            saveState(); closeFinanceModal(); renderAll(); showToast("Kas dicatat", "success");
        }
        function deleteFinance(id) {
            if (appState.currentUser && appState.currentUser.isGuest) return;
            appState.finances = appState.finances.filter(f => f.id !== id);
            saveState(); renderAll();
        }

        async function syncFromGoogleSheets(showNotification = true) {
            const url = appState.settings.sheetsApiUrl || DEFAULT_APPS_SCRIPT_URL;
            if (!url) return;
            try {
                const fetchUrl = `${url}?action=getData&workspaceId=${SHARED_WORKSPACE_ID}&t=${Date.now()}`;
                const response = await fetch(fetchUrl, { method: 'GET', mode: 'cors' });
                const result = await response.json();
                const cloudData = result.data ? result.data : result;
                if (cloudData && (cloudData.agendas || cloudData.tasks)) {
                    appState.agendas = cloudData.agendas || appState.agendas;
                    appState.tasks = cloudData.tasks || appState.tasks;
                    appState.notulensi = cloudData.notulensi || appState.notulensi;
                    appState.finances = cloudData.finances || appState.finances;
                    appState.schedules = cloudData.schedules || appState.schedules;
                    saveState(true);
                    renderAll();
                    if (showNotification) showToast("Data diperbarui dari Google Sheets!", "success");
                }
            } catch (err) { }
        }

        function renderAll() {
            renderDashboard();
            renderAgendaGrid();
            renderTugasGrid();
            renderNotulensiGrid();
            renderFinanceView();
            renderJadwalGrid();
            renderDashCalendarWidget();
            renderCalendarWidget();
            renderLiveCountdowns();
            setupUserUI();
            updateTodayTomorrowBadges();
            lucide.createIcons();
        }

        function renderDashboard() {
            const doneTasks = appState.tasks.filter(t => t.status === 'Terkumpul').length;
            const taskPct = appState.tasks.length > 0 ? Math.round((doneTasks / appState.tasks.length) * 100) : 0;
            const pendingAgenda = appState.agendas.filter(a => a.status !== 'Terlaksana').length;

            if (document.getElementById('statTotalTugas')) document.getElementById('statTotalTugas').innerText = appState.tasks.length;
            if (document.getElementById('statTugasPct')) document.getElementById('statTugasPct').innerText = `${taskPct}% Terkumpul`;
            if (document.getElementById('statTotalAgenda')) document.getElementById('statTotalAgenda').innerText = appState.agendas.length;
            if (document.getElementById('statAgendaPending')) document.getElementById('statAgendaPending').innerText = `${pendingAgenda} Belum Terlaksana`;
            if (document.getElementById('statTotalNotulensi')) document.getElementById('statTotalNotulensi').innerText = appState.notulensi.length;

            const income = appState.finances.filter(f => f.type === 'Pemasukan').reduce((a, b) => a + b.amount, 0);
            const expense = appState.finances.filter(f => f.type === 'Pengeluaran').reduce((a, b) => a + b.amount, 0);
            if (document.getElementById('statTotalIncome')) document.getElementById('statTotalIncome').innerText = `Rp ${(income - expense).toLocaleString()}`;
        }

        function updateTodayTomorrowBadges() {
            const todayStr = new Date().toISOString().split('T')[0];
            const tomorrowDate = new Date(); tomorrowDate.setDate(tomorrowDate.getDate() + 1);
            const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

            const todayAgendas = appState.agendas.filter(a => a.tanggal === todayStr).length;
            const todayTasks = appState.tasks.filter(t => t.deadline.startsWith(todayStr)).length;
            const tomorrowAgendas = appState.agendas.filter(a => a.tanggal === tomorrowStr).length;
            const tomorrowTasks = appState.tasks.filter(t => t.deadline.startsWith(tomorrowStr)).length;

            if (document.getElementById('badgeCountToday')) {
                document.getElementById('badgeCountToday').innerText = `${todayAgendas} Agenda • ${todayTasks} Tugas`;
            }
            if (document.getElementById('badgeCountTomorrow')) {
                document.getElementById('badgeCountTomorrow').innerText = `${tomorrowAgendas} Agenda • ${tomorrowTasks} Tugas`;
            }
        }

        function filterAgendaByShortcut(type) {
            const targetDate = new Date();
            if (type === 'tomorrow') targetDate.setDate(targetDate.getDate() + 1);
            const dateStr = targetDate.toISOString().split('T')[0];
            openDateDetail(dateStr);
        }

        function renderLiveCountdowns() {
            const now = new Date();

            const pendingAgendas = appState.agendas
                .filter(a => a.status !== 'Terlaksana' && a.tanggal && a.jam)
                .map(a => ({ ...a, target: new Date(`${a.tanggal}T${a.jam}:00`) }))
                .filter(a => a.target > now)
                .sort((a, b) => a.target - b.target);

            const agendaContainer = document.getElementById('dashboardCountdownAgenda');
            if (agendaContainer) {
                if (pendingAgendas.length === 0) {
                    agendaContainer.innerHTML = '<p class="text-slate-400 text-center py-2">Tidak ada agenda mendatang.</p>';
                } else {
                    const nextAg = pendingAgendas[0];
                    const diffMs = nextAg.target - now;
                    const hours = Math.floor(diffMs / 3600000);
                    const minutes = Math.floor((diffMs % 3600000) / 60000);
                    const seconds = Math.floor((diffMs % 60000) / 1000);

                    agendaContainer.innerHTML = `
                        <div onclick="switchTab('agenda')" class="cursor-pointer p-3 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 rounded-2xl space-y-2 transition">
                            <div class="flex justify-between items-center"><b class="text-slate-900 dark:text-white">${nextAg.nama}</b><span class="text-[10px] text-pink-500 font-bold">${nextAg.tanggal}</span></div>
                            <p class="text-[11px] text-slate-500">📍 ${nextAg.lokasi}</p>
                            <div class="flex gap-2 pt-1 font-mono text-xs font-bold text-amber-500">
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(hours).padStart(2, '0')} Jam</span> : 
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(minutes).padStart(2, '0')} Mnt</span> : 
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(seconds).padStart(2, '0')} Dtk</span>
                            </div>
                        </div>
                    `;
                }
            }

            const pendingTasks = appState.tasks
                .filter(t => t.status !== 'Terkumpul' && t.deadline)
                .map(t => ({ ...t, target: new Date(t.deadline) }))
                .filter(t => t.target > now)
                .sort((a, b) => a.target - b.target);

            const taskContainer = document.getElementById('dashboardCountdownTask');
            if (taskContainer) {
                if (pendingTasks.length === 0) {
                    taskContainer.innerHTML = '<p class="text-slate-400 text-center py-2">Tidak ada deadline tugas aktif.</p>';
                } else {
                    const nextTk = pendingTasks[0];
                    const diffMs = nextTk.target - now;
                    const hours = Math.floor(diffMs / 3600000);
                    const minutes = Math.floor((diffMs % 3600000) / 60000);
                    const seconds = Math.floor((diffMs % 60000) / 1000);

                    taskContainer.innerHTML = `
                        <div onclick="switchTab('tugas')" class="cursor-pointer p-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-2xl space-y-2 transition">
                            <div class="flex justify-between items-center"><b class="text-slate-900 dark:text-white">${nextTk.nama}</b><span class="text-[10px] text-amber-500 font-bold">${nextTk.dosen}</span></div>
                            <p class="text-[11px] text-slate-500">⏳ Deadline: ${nextTk.deadline.replace('T', ' ')}</p>
                            <div class="flex gap-2 pt-1 font-mono text-xs font-bold text-pink-500">
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(hours).padStart(2, '0')} Jam</span> : 
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(minutes).padStart(2, '0')} Mnt</span> : 
                                <span class="bg-black/30 px-2 py-1 rounded-lg">${String(seconds).padStart(2, '0')} Dtk</span>
                            </div>
                        </div>
                    `;
                }
            }
        }

        function renderDashCalendarWidget() {
            const grid = document.getElementById('dashCalendarGrid');
            if (!grid) return;
            grid.innerHTML = '';
            const year = dashCalendarDate.getFullYear();
            const month = dashCalendarDate.getMonth();
            const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
            if (document.getElementById('dashCalendarMonthYear')) {
                document.getElementById('dashCalendarMonthYear').innerHTML = `<i data-lucide="calendar" class="w-4 h-4 text-indigo-500"></i> Kalender Interaktif (${monthNames[month]} ${year})`;
            }

            const firstDayIndex = new Date(year, month, 1).getDay();
            const totalDays = new Date(year, month + 1, 0).getDate();

            for (let i = 0; i < firstDayIndex; i++) grid.innerHTML += `<div></div>`;

            for (let day = 1; day <= totalDays; day++) {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const hasAgenda = appState.agendas.some(a => a.tanggal === dateStr);
                const hasTask = appState.tasks.some(t => t.deadline.startsWith(dateStr));
                let indicatorHTML = '';
                if (hasAgenda && hasTask) indicatorHTML = '<div class="flex gap-0.5 mt-0.5 justify-center"><span class="w-1.5 h-1.5 rounded-full bg-pink-500"></span><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span></div>';
                else if (hasAgenda) indicatorHTML = '<div class="flex justify-center mt-0.5"><span class="w-1.5 h-1.5 rounded-full bg-pink-500"></span></div>';
                else if (hasTask) indicatorHTML = '<div class="flex justify-center mt-0.5"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span></div>';

                grid.innerHTML += `
                    <div onclick="openDateDetail('${dateStr}')" class="aspect-square bg-slate-50 dark:bg-[#131d38] hover:bg-indigo-600/20 rounded-xl flex flex-col items-center justify-center text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer shadow-sm border border-slate-200 dark:border-slate-800 transition">
                        <span>${day}</span>
                        ${indicatorHTML}
                    </div>
                `;
            }
            lucide.createIcons();
        }

        function changeDashMonth(dir) { dashCalendarDate.setMonth(dashCalendarDate.getMonth() + dir); renderDashCalendarWidget(); }

        function openDateDetail(dateStr) {
            const titleEl = document.getElementById('dateDetailTitle');
            const contentEl = document.getElementById('dateDetailContent');
            if (!titleEl || !contentEl) return;
            titleEl.innerText = `Rangkuman Tanggal: ${dateStr}`;
            contentEl.innerHTML = '';
            const agendas = appState.agendas.filter(a => a.tanggal === dateStr);
            const tasks = appState.tasks.filter(t => t.deadline.startsWith(dateStr));

            if (agendas.length === 0 && tasks.length === 0) {
                contentEl.innerHTML = '<p class="text-slate-400 text-center py-4">Tidak ada agenda atau tugas pada tanggal ini.</p>';
            } else {
                agendas.forEach(a => {
                    contentEl.innerHTML += `<div class="p-2.5 bg-pink-50 dark:bg-pink-950/40 border border-pink-200 dark:border-pink-900 rounded-xl text-xs space-y-1"><b class="text-pink-600">[Agenda] ${a.nama}</b><br><span class="text-slate-500">Lokasi: ${a.lokasi} | Jam: ${a.jam}</span></div>`;
                });
                tasks.forEach(t => {
                    contentEl.innerHTML += `<div class="p-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl text-xs space-y-1"><b class="text-amber-600">[Tugas] ${t.nama}</b><br><span class="text-slate-500">Dosen: ${t.dosen} | Status: ${t.status}</span></div>`;
                });
            }
            document.getElementById('modalDateDetail').classList.remove('hidden');
        }
        function closeDateDetailModal() { document.getElementById('modalDateDetail').classList.add('hidden'); }

        function renderAgendaGrid() {
            const grid = document.getElementById('agendaGrid');
            if (!grid) return;
            grid.innerHTML = '';
            const isGuest = appState.currentUser && appState.currentUser.isGuest;
            appState.agendas.forEach(a => {
                const attachmentBtn = a.attachmentId ? `<button onclick="downloadAttachment('${a.attachmentId}', '${a.attachmentName}')" class="text-xs font-bold text-cyan-400 flex items-center gap-1 mt-1"><i data-lucide="paperclip" class="w-3 h-3"></i> ${a.attachmentName}</button>` : '';
                grid.innerHTML += `
                    <div class="app-card bg-white dark:bg-[#0f172a] p-4 rounded-3xl border border-pink-500/30 space-y-3 shadow-sm">
                        <div class="flex justify-between items-center gap-2 flex-wrap">
                            <select ${isGuest ? 'disabled' : ''} onchange="quickUpdateAgenda('${a.id}', 'kriteria', this.value)" class="text-[11px] font-bold text-pink-600 dark:text-pink-400 bg-pink-500/15 border border-pink-500/30 px-2.5 py-1 rounded-xl outline-none cursor-pointer">
                                <option value="Umum" ${a.kriteria === 'Umum' ? 'selected' : ''}>Kriteria: Umum</option>
                                <option value="Khusus" ${a.kriteria === 'Khusus' ? 'selected' : ''}>Kriteria: Khusus</option>
                                <option value="Tugas" ${a.kriteria === 'Tugas' ? 'selected' : ''}>Kriteria: Tugas</option>
                            </select>
                            <select ${isGuest ? 'disabled' : ''} onchange="quickUpdateAgenda('${a.id}', 'status', this.value)" class="text-[11px] font-bold ${a.status === 'Terlaksana' ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30' : 'text-amber-600 dark:text-amber-400 bg-amber-500/15 border-amber-500/30'} border px-2.5 py-1 rounded-xl outline-none cursor-pointer">
                                <option value="Belum Terlaksana" ${a.status === 'Belum Terlaksana' ? 'selected' : ''}>Belum Terlaksana</option>
                                <option value="Terlaksana" ${a.status === 'Terlaksana' ? 'selected' : ''}>Terlaksana</option>
                            </select>
                        </div>
                        <h4 class="font-bold text-slate-900 dark:text-white text-sm">${a.nama}</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400">📍 ${a.lokasi} | 📅 ${a.tanggal} ${a.jam}</p>
                        ${attachmentBtn}
                        <div class="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 guest-hide">
                            <button onclick="openAgendaModal('${a.id}')" class="text-pink-600 dark:text-pink-400 font-bold text-xs">Edit</button>
                            <button onclick="deleteAgenda('${a.id}')" class="text-rose-500 font-bold text-xs">Hapus</button>
                        </div>
                    </div>
                `;
            });
        }

        function renderTugasGrid() {
            const grid = document.getElementById('tugasGrid');
            if (!grid) return;
            grid.innerHTML = '';
            const isGuest = appState.currentUser && appState.currentUser.isGuest;
            appState.tasks.forEach(t => {
                const attachmentBtn = t.attachmentId ? `<button onclick="downloadAttachment('${t.attachmentId}', '${t.attachmentName}')" class="text-xs font-bold text-cyan-400 flex items-center gap-1 mt-1"><i data-lucide="paperclip" class="w-3 h-3"></i> ${t.attachmentName}</button>` : '';
                grid.innerHTML += `
                    <div class="app-card bg-white dark:bg-[#0f172a] p-4 rounded-3xl border border-amber-500/30 space-y-3 shadow-sm">
                        <div class="flex justify-between items-center gap-2 flex-wrap">
                            <select ${isGuest ? 'disabled' : ''} onchange="quickUpdateTugas('${t.id}', 'pengerjaan', this.value)" class="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 rounded-xl outline-none cursor-pointer">
                                <option value="Belum dikerjakan" ${t.pengerjaan === 'Belum dikerjakan' ? 'selected' : ''}>Belum dikerjakan</option>
                                <option value="Dalam proses" ${t.pengerjaan === 'Dalam proses' ? 'selected' : ''}>Dalam proses</option>
                                <option value="Selesai" ${t.pengerjaan === 'Selesai' ? 'selected' : ''}>Selesai</option>
                            </select>
                            <select ${isGuest ? 'disabled' : ''} onchange="quickUpdateTugas('${t.id}', 'status', this.value)" class="text-[11px] font-bold ${t.status === 'Terkumpul' ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30' : 'text-rose-600 dark:text-rose-400 bg-rose-500/15 border-rose-500/30'} border px-2.5 py-1 rounded-xl outline-none cursor-pointer">
                                <option value="Belum Terkumpul" ${t.status === 'Belum Terkumpul' ? 'selected' : ''}>Belum Terkumpul</option>
                                <option value="Terkumpul" ${t.status === 'Terkumpul' ? 'selected' : ''}>Terkumpul</option>
                            </select>
                        </div>
                        <h4 class="font-bold text-slate-900 dark:text-white text-sm">${t.nama}</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Dosen: ${t.dosen} | Deadline: ${t.deadline.replace('T', ' ')}</p>
                        ${t.catatan ? `<div class="p-2 bg-slate-50 dark:bg-[#131d38] rounded-xl text-[11px] text-slate-500"><b>Catatan:</b> ${t.catatan}</div>` : ''}
                        ${attachmentBtn}
                        <div class="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 guest-hide">
                            <button onclick="openTugasModal('${t.id}')" class="text-amber-600 dark:text-amber-400 font-bold text-xs">Edit</button>
                            <button onclick="deleteTugas('${t.id}')" class="text-rose-500 font-bold text-xs">Hapus</button>
                        </div>
                    </div>
                `;
            });
        }

        function renderNotulensiGrid() {
            const grid = document.getElementById('notulensiGrid');
            if (!grid) return;
            grid.innerHTML = '';
            appState.notulensi.forEach(n => {
                grid.innerHTML += `
                    <div class="app-card bg-white dark:bg-[#0f172a] p-4 rounded-3xl border border-indigo-500/30 space-y-2 shadow-sm">
                        <h4 class="font-bold text-slate-900 dark:text-white text-sm">${n.judul}</h4>
                        <p class="text-xs text-slate-500">Tanggal: ${n.tanggal}</p>
                        <div class="flex justify-between items-center pt-2">
                            <button onclick="downloadDirectPDF('${n.id}')" class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md">Unduh PDF Formal</button>
                            <div class="guest-hide flex gap-3">
                                <button onclick="openNotulensiFormModal('${n.id}')" class="text-indigo-600 text-xs font-bold">Edit</button>
                                <button onclick="deleteNotulensi('${n.id}')" class="text-rose-500 text-xs font-bold">Hapus</button>
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        function renderJadwalGrid() {
            const grid = document.getElementById('jadwalWeekGrid');
            if (!grid) return;
            grid.innerHTML = '';
            ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].forEach(d => {
                let html = '';
                appState.schedules.filter(s => s.hari === d).forEach(s => {
                    html += `
                        <div class="p-3 bg-slate-50 dark:bg-[#131d38] rounded-2xl text-xs space-y-1.5 border border-cyan-500/20">
                            <div class="flex justify-between items-start gap-2">
                                <b class="text-slate-900 dark:text-white">${s.matkul}</b>
                                <span class="text-[10px] font-mono font-bold text-cyan-600 dark:text-cyan-400 shrink-0">${s.jam}</span>
                            </div>
                            <p class="text-[11px] text-slate-500">Ruang: ${s.ruang} • ${s.dosen}</p>
                            <div class="flex justify-end gap-3 pt-1 guest-hide">
                                <button onclick="openJadwalModal('${s.id}')" class="text-cyan-600 font-bold text-[11px]">Edit</button>
                                <button onclick="deleteJadwal('${s.id}')" class="text-rose-500 font-bold text-[11px]">Hapus</button>
                            </div>
                        </div>
                    `;
                });
                grid.innerHTML += `<div class="app-card bg-white dark:bg-[#0f172a] p-4 rounded-3xl border border-cyan-500/30 space-y-2.5"><h4 class="font-bold text-cyan-600">${d}</h4>${html || '<p class="text-xs text-slate-400">Tidak ada jadwal</p>'}</div>`;
            });
        }

        function renderFinanceView() {
            const tbody = document.getElementById('financeTableBody');
            if (!tbody) return;
            tbody.innerHTML = '';
            appState.finances.forEach(f => {
                tbody.innerHTML += `
                    <tr>
                        <td class="py-2.5">${f.date}</td>
                        <td class="py-2.5 font-semibold">${f.desc}</td>
                        <td class="py-2.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${f.type === 'Pemasukan' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${f.type}</span></td>
                        <td class="py-2.5 text-right font-bold ${f.type === 'Pemasukan' ? 'text-emerald-500' : 'text-rose-500'}">Rp ${f.amount.toLocaleString()}</td>
                        <td class="py-2.5 text-center action-col"><button onclick="deleteFinance('${f.id}')" class="text-rose-500 guest-hide font-semibold text-xs">Hapus</button></td>
                    </tr>
                `;
            });
        }

        function renderCalendarWidget() {
            const grid = document.getElementById('calendarFullGrid');
            if (!grid) return;
            grid.innerHTML = '';
            const year = currentCalendarDate.getFullYear();
            const month = currentCalendarDate.getMonth();
            const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
            if (document.getElementById('calendarFullMonthYear')) document.getElementById('calendarFullMonthYear').innerText = `${monthNames[month]} ${year}`;

            const firstDayIndex = new Date(year, month, 1).getDay();
            const totalDays = new Date(year, month + 1, 0).getDate();

            for (let i = 0; i < firstDayIndex; i++) grid.innerHTML += `<div></div>`;

            for (let day = 1; day <= totalDays; day++) {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const hasAgenda = appState.agendas.some(a => a.tanggal === dateStr);
                const hasTask = appState.tasks.some(t => t.deadline.startsWith(dateStr));
                let indicatorHTML = '';
                if (hasAgenda && hasTask) indicatorHTML = '<div class="flex gap-0.5 mt-1 justify-center"><span class="w-1.5 h-1.5 rounded-full bg-pink-500"></span><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span></div>';
                else if (hasAgenda) indicatorHTML = '<div class="flex justify-center mt-1"><span class="w-1.5 h-1.5 rounded-full bg-pink-500"></span></div>';
                else if (hasTask) indicatorHTML = '<div class="flex justify-center mt-1"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span></div>';

                grid.innerHTML += `
                    <div onclick="openDateDetail('${dateStr}')" class="aspect-square bg-slate-50 dark:bg-[#131d38] hover:bg-indigo-600/20 rounded-2xl flex flex-col items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer shadow-sm border border-slate-200 dark:border-slate-800 transition">
                        <span>${day}</span>
                        ${indicatorHTML}
                    </div>
                `;
            }
        }
        function renderFullCalendar() { renderCalendarWidget(); }
        function changeMonth(dir) { currentCalendarDate.setMonth(currentCalendarDate.getMonth() + dir); renderCalendarWidget(); }

        function handleCredentialLogin(e) {
            e.preventDefault();
            const userInput = document.getElementById('loginUsername').value.trim();
            const passInput = document.getElementById('loginPassword').value.trim();

            if (userInput === VALID_USER && passInput === VALID_PASS) {
                appState.currentUser = { name: VALID_USER, username: VALID_USER, email: `${VALID_USER}@myjadwal.app`, accessId: SHARED_WORKSPACE_ID, isGuest: false };
                saveState(true); initAppAfterLogin(); syncFromGoogleSheets(false);
                showToast(`Selamat datang kembali, ${VALID_USER}!`, "success");
            } else {
                showToast("Username atau Password salah!", "error");
            }
        }

        function openGuestLoginModal() { document.getElementById('modalGuestLogin').classList.remove('hidden'); }
        function closeGuestLoginModal() { document.getElementById('modalGuestLogin').classList.add('hidden'); }
        function handleGuestLogin(e) {
            e.preventDefault();
            const inputId = document.getElementById('guestInputUniqueId').value.trim().toUpperCase();
            appState.currentUser = { name: "Tamu", email: "guest@myjadwal.com", accessId: inputId, isGuest: true };
            saveState(true); closeGuestLoginModal(); initAppAfterLogin();
            syncFromGoogleSheets(false);
            showToast("Berhasil masuk sebagai Tamu", "success");
        }

        function initAppAfterLogin() {
            document.getElementById('authScreen').classList.add('hidden');
            document.getElementById('mainApp').classList.remove('hidden');
            setupUserUI(); renderAll();
        }

        function logout() {
            appState.currentUser = null; saveState(true);
            document.getElementById('mainApp').classList.add('hidden');
            document.getElementById('authScreen').classList.remove('hidden');
            showToast("Berhasil keluar akun.", "info");
        }

        function setupUserUI() {
            const user = appState.currentUser;
            if (!user) return;
            if (document.getElementById('dashUserName')) document.getElementById('dashUserName').innerText = user.name;
            if (document.getElementById('dashUserEmail')) document.getElementById('dashUserEmail').innerText = user.isGuest ? "Mode Tamu" : `@${user.username}`;
            if (document.getElementById('dashAccessID')) document.getElementById('dashAccessID').innerText = user.accessId || SHARED_WORKSPACE_ID;
            document.querySelectorAll('.guest-hide').forEach(el => el.style.display = user.isGuest ? 'none' : '');
        }

        function copyAccessID() {
            navigator.clipboard.writeText(document.getElementById('dashAccessID').innerText).then(() => showToast("ID Akses disalin!", "success"));
        }

        function cycleAppTheme() {
            const modes = ['dark', 'light', 'neon'];
            const nextMode = modes[(modes.indexOf(appState.settings.themeMode || 'dark') + 1) % modes.length];
            setThemeMode(nextMode);
        }

        function setThemeMode(mode) {
            appState.settings.themeMode = mode;
            saveState(true); applyTheme(); syncSettingsUI();
            showToast(`Tema PWA: ${mode.toUpperCase()}`, "info");
        }

        function applyTheme() {
            const mode = appState.settings.themeMode || 'dark';
            const body = document.getElementById('appBody');
            const html = document.documentElement;

            if (mode === 'light') {
                html.classList.remove('dark');
                body.className = "bg-gradient-to-br from-slate-100 via-indigo-50 to-pink-50 text-slate-900 min-h-screen flex flex-col transition-colors duration-300";
            } else if (mode === 'neon') {
                html.classList.add('dark');
                body.className = "bg-gradient-to-br from-[#0a001a] via-[#1b003a] to-[#02182b] text-cyan-200 min-h-screen flex flex-col transition-colors duration-300";
            } else {
                html.classList.add('dark');
                body.className = "bg-gradient-to-br from-[#070b19] via-[#0f172a] to-[#1e1b4b] text-slate-100 min-h-screen flex flex-col transition-colors duration-300";
            }
        }

        function setFontSize(size) {
            appState.settings.fontSize = size;
            saveState(true); applyFontSize(); syncSettingsUI();
            showToast(`Ukuran font: ${size}`, "info");
        }

        function applyFontSize() {
            const size = appState.settings.fontSize || 'medium';
            const root = document.documentElement;
            root.style.fontSize = size === 'small' ? '14px' : (size === 'large' ? '18px' : '16px');
        }

        function syncSettingsUI() {
            const mode = appState.settings.themeMode || 'dark';
            const size = appState.settings.fontSize || 'medium';

            ['dark', 'light', 'neon'].forEach(m => {
                const btn = document.getElementById(`btnTheme${m.charAt(0).toUpperCase() + m.slice(1)}`);
                if (btn) btn.className = m === mode ? "py-2 px-3 rounded-xl text-xs font-bold border border-pink-500 bg-pink-600 text-white shadow" : "py-2 px-3 rounded-xl text-xs font-bold border border-slate-700 text-slate-300";
            });

            ['small', 'medium', 'large'].forEach(s => {
                const btn = document.getElementById(`btnFont${s.charAt(0).toUpperCase() + s.slice(1)}`);
                if (btn) btn.className = s === size ? "py-2 px-3 rounded-xl text-xs font-bold border border-cyan-500 bg-cyan-600 text-white shadow" : "py-2 px-3 rounded-xl text-xs font-bold border border-slate-700 text-slate-300";
            });

            if (document.getElementById('alarmEnabledToggle')) document.getElementById('alarmEnabledToggle').checked = appState.settings.alarmEnabled !== false;
            if (document.getElementById('alarmVolumeSlider')) document.getElementById('alarmVolumeSlider').value = appState.settings.alarmVolume ?? 80;
            if (document.getElementById('alarmVolumeLabel')) document.getElementById('alarmVolumeLabel').innerText = `${appState.settings.alarmVolume ?? 80}%`;

            updateNotifPermissionBadgeUI();
        }

        function updateNotifPermissionBadgeUI() {
            const badge = document.getElementById('notifPermissionStatusBadge');
            const toggleBtn = document.getElementById('btnTogglePushStatus');
            if (!badge || !toggleBtn) return;

            if (!("Notification" in window)) {
                badge.innerText = "Tidak Didukung";
                badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-500";
                return;
            }

            if (Notification.permission === "granted") {
                if (appState.settings.pushNotifEnabled !== false) {
                    badge.innerText = "Aktif (Diizinkan)";
                    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500";
                    toggleBtn.innerText = "Nonaktifkan";
                    toggleBtn.className = "py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 shadow-md";
                } else {
                    badge.innerText = "Dinonaktifkan";
                    badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500";
                    toggleBtn.innerText = "Aktifkan Kembali";
                    toggleBtn.className = "py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 shadow-md";
                }
            } else {
                badge.innerText = "Belum Diizinkan";
                badge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500";
                toggleBtn.innerText = "Status Nonaktif";
            }
        }

        function requestBrowserNotificationPermission() {
            if (!("Notification" in window)) {
                showToast("Browser tidak mendukung push notification.", "error");
                return;
            }
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    appState.settings.pushNotifEnabled = true;
                    saveState(true);
                    updateNotifPermissionBadgeUI();
                    showToast("Izin notifikasi berhasil diberikan!", "success");
                    sendSystemNotification("MyJadwal PWA", "Notifikasi latar belakang diaktifkan.");
                } else {
                    showToast("Izin notifikasi ditolak oleh browser.", "error");
                    updateNotifPermissionBadgeUI();
                }
            });
        }

        function togglePushNotificationStatus() {
            if (!("Notification" in window)) return;
            if (Notification.permission !== "granted") {
                requestBrowserNotificationPermission();
                return;
            }
            appState.settings.pushNotifEnabled = !appState.settings.pushNotifEnabled;
            saveState(true);
            updateNotifPermissionBadgeUI();
            if (appState.settings.pushNotifEnabled) {
                showToast("Notifikasi PWA diaktifkan.", "success");
            } else {
                showToast("Notifikasi PWA dinonaktifkan.", "info");
            }
        }

        function toggleAlarmSetting() {
            appState.settings.alarmEnabled = document.getElementById('alarmEnabledToggle').checked;
            saveState(true); showToast("Alarm diperbarui", "info");
        }

        function updateAlarmVolume(val) {
            appState.settings.alarmVolume = parseInt(val, 10);
            document.getElementById('alarmVolumeLabel').innerText = `${val}%`;
            saveState(true);
        }

        function playAlarmSound(isTest = false) {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                const audioCtx = new AudioCtx();
                const vol = (appState.settings.alarmVolume ?? 80) / 100;
                [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.2);
                    gain.gain.setValueAtTime(vol * 0.5, audioCtx.currentTime + i * 0.2);
                    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.2 + 0.35);
                    osc.connect(gain); gain.connect(audioCtx.destination);
                    osc.start(audioCtx.currentTime + i * 0.2);
                    osc.stop(audioCtx.currentTime + i * 0.2 + 0.36);
                });
                if (isTest) showToast("🔊 Tes Bunyi Alarm Aktif!", "success");
            } catch (e) {
                if (isTest) showToast("Ketuk layar sekali agar audio PWA diizinkan.", "error");
            }
        }

        function sendSystemNotification(title, bodyText) {
            if (appState.settings.pushNotifEnabled === false) return;
            if ("Notification" in window && Notification.permission === "granted") {
                if (navigator.serviceWorker && navigator.serviceWorker.controller) {
                    navigator.serviceWorker.ready.then(reg => reg.showNotification(title, { body: bodyText, vibrate: [200, 100, 200] }));
                } else {
                    new Notification(title, { body: bodyText });
                }
            }
        }

        function switchTab(tabId) {
            document.querySelectorAll('section[id^="view-"]').forEach(sec => sec.classList.add('hidden'));
            const targetSec = document.getElementById(`view-${tabId}`);
            if (targetSec) targetSec.classList.remove('hidden');

            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-gradient-to-r', 'from-pink-600', 'via-violet-600', 'to-indigo-600', 'text-white', 'font-bold', 'shadow-sm');
                btn.classList.add('text-slate-500', 'dark:text-slate-400');
            });
            const activeBtn = document.getElementById(`nav-${tabId}`);
            if (activeBtn) {
                activeBtn.classList.remove('text-slate-500', 'dark:text-slate-400');
                activeBtn.classList.add('bg-gradient-to-r', 'from-pink-600', 'via-violet-600', 'to-indigo-600', 'text-white', 'font-bold', 'shadow-sm');
            }
            if (tabId === 'kalender') renderFullCalendar();
        }

        function startClockAndReminders() {
            const daysIndo = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
            const monthsIndo = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

            const updateTick = () => {
                const now = new Date();
                if (document.getElementById('realtimeDayDate')) {
                    document.getElementById('realtimeDayDate').innerText = `${daysIndo[now.getDay()]}, ${now.getDate()} ${monthsIndo[now.getMonth()]} ${now.getFullYear()}`;
                }
                if (document.getElementById('realtimeClock')) {
                    document.getElementById('realtimeClock').innerText = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}.${String(now.getSeconds()).padStart(2, '0')} WIB`;
                }

                renderLiveCountdowns();

                if (now.getSeconds() === 0) checkUpcomingReminders(now);
            };

            updateTick();
            setInterval(updateTick, 1000);
        }

        function checkUpcomingReminders(now) {
            if (appState.settings.pushNotifEnabled === false) return;
            appState.agendas.forEach(a => {
                if (a.status === 'Terlaksana' || !a.tanggal || !a.jam) return;
                const diffMins = Math.round((new Date(`${a.tanggal}T${a.jam}:00`) - now) / 60000);
                if (diffMins === 30 && !notifiedEvents.has(`AG_30M_${a.id}`)) {
                    notifiedEvents.add(`AG_30M_${a.id}`);
                    playAlarmSound(false);
                    showToast(`⏰ 30 Menit Lagi: Agenda "${a.nama}"`, "info");
                    sendSystemNotification(`⏰ 30 Menit Lagi: ${a.nama}`, `Menuju ${a.lokasi}`);
                }
            });

            appState.tasks.forEach(t => {
                if (t.status === 'Terkumpul' || !t.deadline) return;
                const diffMins = Math.round((new Date(t.deadline) - now) / 60000);
                if (diffMins === 30 && !notifiedEvents.has(`TG_30M_${t.id}`)) {
                    notifiedEvents.add(`TG_30M_${t.id}`);
                    playAlarmSound(false);
                    showToast(`⏰ Deadline Tugas 30 Menit Lagi!`, "error");
                    sendSystemNotification(`⏰ Deadline 30 Menit Lagi!`, t.nama);
                }
            });
        }

        function showToast(msg, type = 'info') {
            const container = document.getElementById('toastContainer');
            if (!container) return;
            const toast = document.createElement('div');
            toast.className = `p-3 rounded-2xl shadow-xl text-xs font-bold text-white ${type === 'success' ? 'bg-emerald-600' : (type === 'error' ? 'bg-rose-600' : 'bg-violet-600')}`;
            toast.innerText = msg;
            container.appendChild(toast);
            setTimeout(() => toast.remove(), 3000);
        }
    </script>
</body>

</html>
