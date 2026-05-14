// 1. Logika Tombol Navigasi (Gunakan pengecekan agar tidak error di halaman lain)
const setupButton = (id, url) => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener('click', () => window.location.href = url);
    }
};

setupButton('btnMulai1', 'https://smb.telkomuniversity.ac.id/cerita-telutizen/prospek-kerja-ui-ux-cerah-studi-sistem-informasi-jawabannya/');
setupButton('btnMulai2', 'https://www.idn.id/back-end-developer-pengertian-tugas-skill-dan-peluang-kerjanya/');
setupButton('btnMulai3', 'https://universitycompare.com/guides/career/it-consultant');
setupButton('btnMulai4', 'https://roadmap.sh/full-stack');
setupButton('btnMulai5', 'https://roadmap.sh/android');
setupButton('btnMulai6', 'https://seas.harvard.edu/news/how-become-data-scientist');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const dataVideo = [
    {
        mapel: "Figma Dasar",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/wE-eGh8gWAk" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/CIUjNIEj2sI" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/qqrR-tn9kCA" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/2_yBfdSfrEI" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed/ex6GsDnqysw" },

            { judul: "Materi 6", link: "https://www.youtube.com/embed/jaLhTcc1D5M" },

            { judul: "Materi 7", link: "https://www.youtube.com/embed/BdHvlAePR-Y" },

            { judul: "Materi 8", link: "https://www.youtube.com/embed/9i2YDbd68_4" }
        ]
    },

    {
        mapel: "Pengembangan Web",
        videos: [
        { judul: "Materi 1", link: "https://www.youtube.com/embed/t8Nxs7F4qEM" },

        { judul: "Materi 2", link: "https://www.youtube.com/embed/_YjAGWZG_SI" },

        { judul: "Materi 3", link: "https://www.youtube.com/embed/RAAd1TelBls" },

        { judul: "Materi 4", link: "https://www.youtube.com/embed/IUEoSoCrdYU" },

        { judul: "Materi 5", link: "https://www.youtube.com/embed/o6rj72vwGPA" },

        { judul: "Materi 6", link: "https://www.youtube.com/embed/o6rj72vwGPA" },

        { judul: "Materi 7", link: "https://www.youtube.com/embed/5Rtr-IRMYMU" },

        { judul: "Materi 8", link: "https://www.youtube.com/embed/SNU4G-Dje5U" },

        { judul: "Materi 9", link: "https://www.youtube.com/embed/iv69OdOdKJM" },

        { judul: "Materi 10", link: "https://www.youtube.com/embed/WVEYzRGckZo" },

        { judul: "Materi 11", link: "https://www.youtube.com/embed/H8su-_BqvVM" },

        { judul: "Materi 12", link: "https://www.youtube.com/embed/BIjkEKIQ7Mg" },

        { judul: "Materi 13", link: "https://www.youtube.com/embed/o4Evv5fzu90" },

        { judul: "Materi 14", link: "https://www.youtube.com/embed/H0AoqAlbC-Q" },

        { judul: "Materi 15", link: "https://www.youtube.com/embed/9CwBI6ItUz8" },

        { judul: "Materi 16", link: "https://www.youtube.com/embed/PKaA3xKiYF0" },

        { judul: "Materi 17", link: "https://www.youtube.com/embed/yfvinzzb7l4" },

        { judul: "Materi 18", link: "https://www.youtube.com/embed/pCHIaPTKiOI" },

        { judul: "Materi 19", link: "https://www.youtube.com/embed/o7p95VVOZes" },

        { judul: "Materi 20", link: "https://www.youtube.com/embed/77OY2lr8Cdo" },

        { judul: "Materi 21", link: "https://www.youtube.com/embed/s8m0JmYcuzM" },

        { judul: "Materi 22", link: "https://www.youtube.com/embed/YZfiDS7UIq0" },

        { judul: "Materi 23", link: "https://www.youtube.com/embed/W0jgNQHMAUo" },

        { judul: "Materi 24", link: "https://www.youtube.com/embed/dLHAn0Oe0Nk" },

        { judul: "Materi 25", link: "https://www.youtube.com/embed/XmmQtmfKKMM" },

        { judul: "Materi 26", link: "https://www.youtube.com/embed/9S45gncPAJs" },

        { judul: "Materi 27", link: "https://www.youtube.com/embed/iO_7P89rcEo" },

        { judul: "Materi 28", link: "https://www.youtube.com/embed/Hj9hGebNfY8" },

        { judul: "Materi 29", link: "https://www.youtube.com/embed/Hj9hGebNfY8" },

        { judul: "Materi 30", link: "https://www.youtube.com/embed/dZHL-t8bRDc" },

        { judul: "Materi 31", link: "https://www.youtube.com/embed/HYvq_j67IBg" },

        { judul: "Materi 32", link: "https://www.youtube.com/embed/yZ4JzwbdkBQ" },

        { judul: "Materi 33", link: "https://www.youtube.com/embed/IKgNxN3tiXw" },

        { judul: "Materi 34", link: "https://www.youtube.com/embed/SMXcNDl10KU" },

        { judul: "Materi 35", link: "https://www.youtube.com/embed/iV9GRzs_dSI" },

        { judul: "Materi 36", link: "https://www.youtube.com/embed/4BXcsc5zPvA" },

        { judul: "Materi 37", link: "https://www.youtube.com/embed/DZaFDFDWw9Q" },

        { judul: "Materi 38", link: "https://www.youtube.com/embed/6lPFCoEe-44" },

        { judul: "Materi 39", link: "https://www.youtube.com/embed/VkXEzODAKiY" },

        { judul: "Materi 40", link: "https://www.youtube.com/embed/p1d1JGh8ccE" },

        { judul: "Materi 41", link: "https://www.youtube.com/embed/nfwOWcoLfMw" },

        { judul: "Materi 42", link: "https://www.youtube.com/embed/ZveTrAaaWCM" },

        { judul: "Materi 43", link: "https://www.youtube.com/embed/sjbxsxkX0E4" },

        { judul: "Materi 44", link: "https://www.youtube.com/embed/cc49MHaopJ0" },

        { judul: "Materi 45", link: "https://www.youtube.com/embed/cc49MHaopJ0" },

        { judul: "Materi 46", link: "https://www.youtube.com/embed/8GrM87HWIEE" },

        { judul: "Materi 47", link: "https://www.youtube.com/embed/zolh32o_lwA" },

        { judul: "Materi 48", link: "https://www.youtube.com/embed/tZWKi0TPuEs" },

        { judul: "Materi 49", link: "https://www.youtube.com/embed/rgvWZZDcKl8" }
    ]
    },
{
    mapel: "Java Script Dasar",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/RwT41El778A" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/3pQ7Qpzl_pY" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/2CQhh_6xU3s" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/8mZsm9ZQFdY" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed /jsW0taT36qU" },

            { judul: "Materi 6", link: "https://www.youtube.com/embed/7HDgJScwIrI" },

            { judul: "Materi 7", link: "https://www.youtube.com/embed/C8U_3_SBk6s" },

            { judul: "Materi 8", link: "https://www.youtube.com/embed/xVmUTO7O7GQ" },

            { judul: "Materi 9", link: "https://www.youtube.com/embed/sM880A3lS5I" },

            { judul: "Materi 10", link: "https://www.youtube.com/embed/a37wgCcBI4A" },

            { judul: "Materi 11", link: "https://www.youtube.com/embed/V5-rQ1MCNSM" },

            { judul: "Materi 12", link: "https://www.youtube.com/embed/LywZF-xcfd8" },

            { judul: "Materi 13", link: "https://www.youtube.com/embed/i4RIoT2tmpw" },

            { judul: "Materi 14", link: "https://www.youtube.com/embed/sbjkjjCcz8M" },

            { judul: "Materi 15", link: "https://www.youtube.com/embed/7f11bDxZSP0" },

            { judul: "Materi 16", link: "https://www.youtube.com/embed/IcBNuBux9ag" },

            { judul: "Materi 17", link: "https://www.youtube.com/embed/LXOG9rHkYOo" },

            { judul: "Materi 18", link: "https://www.youtube.com/embed/AT5hfOL1Ddk" },

            { judul: "Materi 19", link: "https://www.youtube.com/embed/C0mPB-lyI1I" },

            { judul: "Materi 20", link: "https://www.youtube.com/embed/wVtdv5BHhno" },

            { judul: "Materi 21", link: "https://www.youtube.com/embed/wQ3nXy4Ho5I" },

            { judul: "Materi 22", link: "https://www.youtube.com/embed/wIrZq4Z9hLU" },

            { judul: "Materi 23", link: "https://www.youtube.com/embed/jRsSVw3Ibhw" },

            { judul: "Materi 24", link: "https://www.youtube.com/embed/k1jVq9WGBdM" },

            { judul: "Materi 25", link: "https://www.youtube.com/embed/Nm-4AY2JGKk" },

            { judul: "Materi 26", link: "https://www.youtube.com/embed/PN42pd5fEs8" },

            { judul: "Materi 27", link: "https://www.youtube.com/embed/qLnU4MDW14o" }
        ]
},

{
    mapel: "PHP Dasar",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/QJMTprXtPa0" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/tpEfl46GSe0" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/rAyVIuIryH0" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/gej2bWVVh7I" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed/9bD5Iqn2gtk" },

            { judul: "Materi 6", link: "https://www.youtube.com/embed/_G3uC7vZk30" },

            { judul: "Materi 7", link: "https://www.youtube.com/embed/RMk4KOgafc4" },

            { judul: "Materi 8", link: "https://www.youtube.com/embed/9RpS0rK1ngA" },

            { judul: "Materi 9", link: "https://www.youtube.com/embed/rKBd6Ka1yxk" },

            { judul: "Materi 10", link: "https://www.youtube.com/embed/dP_FH-hFdbM" },

            { judul: "Materi 11", link: "https://www.youtube.com/embed/gu0Afr1bsrc" },

            { judul: "Materi 12", link: "https://www.youtube.com/embed/IB7ZK0mRVh0" },

            { judul: "Materi 13", link: "https://www.youtube.com/embed/2y4C7Tamddo" },

            { judul: "Materi 14", link: "https://www.youtube.com/embed/e1yzVQhHWzQ" },

            { judul: "Materi 15", link: "https://www.youtube.com/embed/LEeVnqLeImU" },

            { judul: "Materi 16", link: "https://www.youtube.com/embed/QDJAKtWKkDA" },

            { judul: "Materi 17", link: "https://www.youtube.com/embed/rNMuCBFrJI4" }
        ]
},
{
    mapel: "Tailwind CSS",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/z3slaXqmkT0" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/ELCr9MyRTH8" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/_lgltVQ3Lvo" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/_38OWbFYYh4" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed/TjYp6n5xCv0" },

            { judul: "Materi 6", link: "https://www.youtube.com/embed/LR5ewsc0y58" },

            { judul: "Materi 7", link: "https://www.youtube.com/embed/BpZVHDeqTOg" },

            { judul: "Materi 8", link: "https://www.youtube.com/embed/Hq0M3zUlegE" },

            { judul: "Materi 9", link: "https://www.youtube.com/embed/tZV_Ax9TyUY" },

            { judul: "Materi 10", link: "https://www.youtube.com/embed/Eglxw06BZp0" },

            { judul: "Materi 11", link: "https://www.youtube.com/embed/Eglxw06BZp0" },

            { judul: "Materi 12", link: "https://www.youtube.com/embed/nEVcCxVeAKA" },

            { judul: "Materi 13", link: "https://www.youtube.com/embed/8Ea4oq8qFtM" },

            { judul: "Materi 14", link: "https://www.youtube.com/embed/k51PlNVTuAo" },

            { judul: "Materi 15", link: "https://www.youtube.com/embed/hjYcz0p1Pkw" },

            { judul: "Materi 16", link: "https://www.youtube.com/embed/VklI5-WvCCc" }
        ]
},

{
    mapel: "React JS Dasar",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/kcnwI_5nKyA" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/RVH_5L5Lsp0" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/Ji8lAuohopk" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/HX2kAHnCEjY" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed/-9Z9a91vTLc" }
        ]
},
{
    mapel: "C++ Dasar",
        videos: [
            { judul: "Materi 1", link: "https://www.youtube.com/embed/WtBF_-pLrjE" },

            { judul: "Materi 2", link: "https://www.youtube.com/embed/kxarfCiubWc" },

            { judul: "Materi 3", link: "https://www.youtube.com/embed/Wzxknjyd3hE" },

            { judul: "Materi 4", link: "https://www.youtube.com/embed/jnRKv873Y0k" },

            { judul: "Materi 5", link: "https://www.youtube.com/embed/6gfNGzDfn7w" },

            { judul: "Materi 6", link: "https://www.youtube.com/embed/Bt7xPtON9NE" },

            { judul: "Materi 7", link: "https://www.youtube.com/embed/vnYWr7jFl5M" },

            { judul: "Materi 8", link: "https://www.youtube.com/embed/-N-iONms8uw" },

            { judul: "Materi 9", link: "https://www.youtube.com/embed/Ei3nBpyTtew" },

            { judul: "Materi 10", link: "https://www.youtube.com/embed/bxNqTu4N-Is" },

            { judul: "Materi 11", link: "https://www.youtube.com/embed/rgdgn4yFg18" },

            { judul: "Materi 12", link: "https://www.youtube.com/embed/k9nBTzvba34" },

            { judul: "Materi 13", link: "https://www.youtube.com/embed/6dAAX5B85PM" },

            { judul: "Materi 14", link: "https://www.youtube.com/embed/-9IyBehKm4g" },

            { judul: "Materi 15", link: "https://www.youtube.com/embed/u5DpGWeVSG8" },

            { judul: "Materi 16", link: "https://www.youtube.com/embed/NAFebwdmMes" },

            { judul: "Materi 17", link: "https://www.youtube.com/embed/cmKs-eEsHfY" },

            { judul: "Materi 18", link: "https://www.youtube.com/embed/kO8iL-yR6uA" },

            { judul: "Materi 19", link: "https://www.youtube.com/embed/Pzy3XWzORNw" },

            { judul: "Materi 20", link: "https://www.youtube.com/embed/ZeqJewFm7zc" },

            { judul: "Materi 21", link: "https://www.youtube.com/embed/we9-GLwXqzk" },

            { judul: "Materi 22", link: "https://www.youtube.com/embed/iTUO1DWVUv8" },

            { judul: "Materi 23", link: "https://www.youtube.com/embed/LXZimpRJwno" },

            { judul: "Materi 24", link: "https://www.youtube.com/embed/4R4QZhsb8lQ" },

            { judul: "Materi 25", link: "https://www.youtube.com/embed/ehopPCb-Q8Y" },

            { judul: "Materi 26", link: "https://www.youtube.com/embed/RElB-9YjIZA" },

            { judul: "Materi 27", link: "https://www.youtube.com/embed/9Xl333kV3GY" },

            { judul: "Materi 28", link: "https://www.youtube.com/embed/0m1QoljhO5o" },

            { judul: "Materi 29", link: "https://www.youtube.com/embed/EtyLyC8PHTA" },

            { judul: "Materi 30", link: "https://www.youtube.com/embed/O1kWNj5Ikro" },

            { judul: "Materi 31", link: "https://www.youtube.com/embed/PftZkpzPdTc" },

            { judul: "Materi 32", link: "https://www.youtube.com/embed/ah8RcGXoK5A" },

            { judul: "Materi 33", link: "https://www.youtube.com/embed/fAiI6_ppKzg" },

            { judul: "Materi 34", link: "https://www.youtube.com/embed/8WhUADLI4RQ" },

            { judul: "Materi 35", link: "https://www.youtube.com/embed/o1DegduG140" },

            { judul: "Materi 36", link: "https://www.youtube.com/embed/5jTGrD55Ws4" },

            { judul: "Materi 37", link: "https://www.youtube.com/embed/-hsKUD4fVRE" },

            { judul: "Materi 38", link: "https://www.youtube.com/embed/3d9jG9V6ouM" },

            { judul: "Materi 39", link: "https://www.youtube.com/embed/G0cml-wvaBc" },

            { judul: "Materi 40", link: "https://www.youtube.com/embed/QFC4DXvRu8o" },

            { judul: "Materi 41", link: "https://www.youtube.com/embed/DpVq7KUHjgY" },

            { judul: "Materi 42", link: "https://www.youtube.com/embed/Sq3_mzqdFj0" },

            { judul: "Materi 43", link: "https://www.youtube.com/embed/iXWYWFZfP98" },

            { judul: "Materi 44", link: "https://www.youtube.com/embed/OpodtuA0xyI" },

            { judul: "Materi 45", link: "https://www.youtube.com/embed/Sq-Efm6vRYA" },

            { judul: "Materi 46", link: "https://www.youtube.com/embed/FkCkMV6wjDs" },

            { judul: "Materi 47", link: "https://www.youtube.com/embed/ELCI_U4OF5w" },

            { judul: "Materi 48", link: "https://www.youtube.com/embed/b2N3_dA8VBU" },

            { judul: "Materi 49", link: "https://www.youtube.com/embed/CymbNTkakQg" },

            { judul: "Materi 50", link: "https://www.youtube.com/embed/jMau81Jh8JU" },

            { judul: "Materi 51", link: "https://www.youtube.com/embed/SZb0mbAWkFg" },

            { judul: "Materi 52", link: "https://www.youtube.com/embed/ADtDGuNFzl8" },

            { judul: "Materi 53", link: "https://www.youtube.com/embed/_yjPqk3uFng" },

            { judul: "Materi 54", link: "https://www.youtube.com/embed/tKIUzW0d4gA" },

            { judul: "Materi 55", link: "https://www.youtube.com/embed/rS-mnrY4Djw" },

            { judul: "Materi 56", link: "https://www.youtube.com/embed/E8L-RjMB8Kk" },

            { judul: "Materi 57", link: "https://www.youtube.com/embed/yzDGvaFUsgg" },

            { judul: "Materi 58", link: "https://www.youtube.com/embed/u3h22jZPUhI" },

            { judul: "Materi 59", link: "https://www.youtube.com/embed/8El0_qrEfgc" },

            { judul: "Materi 60", link: "https://www.youtube.com/embed/dth70PlVFvQ" },

            { judul: "Materi 61", link: "https://www.youtube.com/embed/BUPXfxSNXpQ" },

            { judul: "Materi 62", link: "https://www.youtube.com/embed/H2sAAx3asZE" },

            { judul: "Materi 63", link: "https://www.youtube.com/embed/Fkg8VaiYgjU" },

            { judul: "Materi 64", link: "https://www.youtube.com/embed/PutBYIbed1k" },

            { judul: "Materi 65", link: "https://www.youtube.com/embed/TMH0QYWvgkI" },

            { judul: "Materi 66", link: "https://www.youtube.com/embed/qgGrNIEAIdw" },

            { judul: "Materi 67", link: "https://www.youtube.com/embed/ODv5oleRpEg" },

            { judul: "Materi 68", link: "https://www.youtube.com/embed/QsRxAZOgBD4" },

            { judul: "Materi 69", link: "https://www.youtube.com/embed/kEVIZGsIA4I" },

            { judul: "Materi 70", link: "https://www.youtube.com/embed/GfTmkJs9MsU" },

            { judul: "Materi 71", link: "https://www.youtube.com/embed/6Bykw0BqK4Q" },

            { judul: "Materi 72", link: "https://www.youtube.com/embed/QoYVkhqyvtc" },

            { judul: "Materi 73", link: "https://www.youtube.com/embed/NYtN2ImqBVw" }
        ]
}
];


function putarVideo(link, judul) {
    const videoFrame = document.getElementById('main-video');
    const judulVideo = document.getElementById('video-title');

    videoFrame.src = link + "?autoplay=1";
    judulVideo.innerText = judul;
}


function renderBab() {
    const babContainer = document.getElementById('bab-list');
    babContainer.innerHTML = "";

    dataVideo.forEach((bab, index) => {
        const item = document.createElement('div');

        item.className = "p-2 mb-2 border rounded bg-light";
        item.style.cursor = "pointer";
        item.innerText = bab.mapel;

        item.onclick = () => {
            renderPlaylist(index);

            // highlight aktif
            document.querySelectorAll('rgb(0, 0, 0)-list div').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
        };

        babContainer.appendChild(item);
    });
}


function renderPlaylist(index = 0) {
    const listContainer = document.getElementById('suggestion-list');
    listContainer.innerHTML = "";

    const videos = dataVideo[index].videos;

    videos.forEach((video) => {

        const videoId = video.link.split('/').pop();

        const item = document.createElement('div');
        item.className = "d-flex align-items-center p-2 mb-3 border rounded shadow-sm bg-white";
        item.style.cursor = "pointer";

        item.innerHTML = `
            <div style="width:120px; margin-right:10px;">
                <img src="https://img.youtube.com/vi/${videoId}/mqdefault.jpg" 
                     class="img-fluid rounded">
            </div>
            
            <div>
                <h6 class="mb-1 fw-bold" style="font-size:0.9rem;">
                    ${video.judul}
                </h6>
                <small class="text-muted">${dataVideo[index].mapel}</small>
            </div>
        `;

        item.onclick = () => putarVideo(video.link, video.judul);

        listContainer.appendChild(item);
    });
}


document.addEventListener('DOMContentLoaded', () => {
    renderBab();
    renderPlaylist(0);

    document.querySelector('#bab-list div')?.classList.add('active');
});