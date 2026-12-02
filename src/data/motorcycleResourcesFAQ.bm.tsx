import RepresentativeExample from "@/components/RepresentativeExample";
import type { FAQItem } from "@/components/FAQAccordion";

// Resources page, Motorcycle tab (Bahasa Malaysia). Built-in list: once the CMS
// has "Resources — Motorcycle" FAQs the page shows those instead, so this
// list is also what src/seed/client-comments-content.ts adds to the CMS.
export const motorcycleResourcesFAQms: FAQItem[] = [
  {
    question: "Apakah itu perjanjian Sewa Beli (HP)?",
    answer:
      "Ia merupakan kontrak di mana anda 'menyewa' motosikal daripada Pemilik (First Class Credit Sdn. Bhd.) dan hak milik berpindah kepada anda setelah pembiayaan diselesaikan sepenuhnya. Anda hanya menjadi pemilik sah selepas ansuran terakhir dijelaskan.",
  },
  {
    question:
      "Adakah Pembiayaan Sewa Beli First Class tertakluk di bawah Akta Sewa Beli 1967?",
    answer:
      "Ya. Semua pembiayaan motosikal kami tertakluk di bawah Akta Sewa Beli 1967, yang melindungi anda sebagai Penyewa.",
  },
  {
    question: "Apakah syarat kelayakan asas untuk memohon?",
    answer:
      "Secara amnya, anda mestilah warganegara Malaysia berumur 18–65 tahun (pada masa permohonan). Anda memerlukan pendapatan bulanan minimum RM1,500.",
  },
  {
    question: "Berapa lama proses kelulusan mengambil masa?",
    answer:
      "Setelah kami menerima dokumen lengkap anda (NRIC, slip gaji 3 bulan terkini, dan penyata KWSP/bank), pra-kelulusan biasanya mengambil masa 24 hingga 48 jam.",
  },
  {
    question: "Bolehkah saya memohon jika skor CCRIS/CTOS saya rendah?",
    answer:
      "Ya, kami menilai lebih daripada sekadar skor. Kami mengambil kira kestabilan pekerjaan semasa dan keupayaan downpayment anda. Walaupun bank tradisional mungkin menolak, kami pakar dalam mencari penyelesaian untuk pelbagai profil kredit.",
  },
  {
    question: "Undang-undang manakah yang mentadbir pinjaman motosikal saya di Malaysia?",
    answer:
      "Semua pembiayaan motosikal di Malaysia tertakluk di bawah Akta Sewa Beli 1967. Ini melindungi anda dengan mengawal selia caj tempoh, peraturan pengambilan semula, dan hak anda sebagai Penyewa.",
  },
  {
    question: "Apakah kadar keuntungan yang ditawarkan?",
    answer:
      "Kadar rata tetap 10.00% setahun (≈ 0.833% sebulan). Kadar ini dikunci untuk sepanjang tempoh pembiayaan.",
  },
  {
    question: "Bagaimanakah faedah dikira?",
    answer:
      "Kami menggunakan kadar rata tetap. Jumlah caj tempoh = Jumlah Dibiayai × Kadar × (Tempoh dalam tahun). Jumlah penuh kemudiannya dibahagikan kepada ansuran yang sama rata sepanjang tempoh.",
  },
  {
    question: "Boleh berikan contoh perwakilan?",
    answer: (
      <>
        <p>Berikut ialah contoh perwakilan biasa untuk pinjaman sewa beli:</p>
        <RepresentativeExample
          title="Contoh Pinjaman Perwakilan"
          rows={[
            { label: "Jumlah pinjaman", value: "RM10,000" },
            { label: "Kadar faedah", value: "10% setahun (kadar rata)" },
            { label: "Tempoh", value: "48 bulan" },
          ]}
          monthlyLabel="Ansuran bulanan"
          monthly="RM294"
          finalLabel="Ansuran akhir"
          final="RM278"
          note="*Kedua-dua ansuran termasuk yuran transaksi."
        />
      </>
    ),
  },
  {
    question: "Apakah tempoh pinjaman minimum & maksimum?",
    answer: "Minimum 1 tahun (12 bulan) dan maksimum 5 tahun (60 bulan).",
  },
  {
    question: "Apakah jumlah maksimum yang boleh dibiayai?",
    answer:
      "Di bawah Akta Sewa Beli 1967, anda boleh membiayai sehingga 100%* daripada nilai motosikal.\n\n*Tertakluk kepada terma & syarat",
  },
  {
    question: "Apakah yuran dan caj yang perlu saya bayar?",
    answer:
      "Menurut PDS: Duti Setem RM20 (tanpa penjamin) atau RM60 (dengan penjamin), Caj e-Hakmilik RM3, dan Pos RM10. Semua yuran didedahkan dengan jelas di awal — tiada caj tersembunyi.",
  },
  {
    question: "Adakah saya memerlukan insurance / Takaful?",
    answer:
      "Ya. Perlindungan insurance / Takaful komprehensif adalah wajib di bawah Akta Sewa Beli 1967 untuk sepanjang tempoh kemudahan HP.",
  },
  {
    question: "Bagaimanakah cara saya membuat bayaran bulanan?",
    answer:
      "1. Auto-debit atau cek bertarikh hadapan\n2. Mesin Deposit Tunai tersedia di semua bank (perkhidmatan 24 jam)\n3. MEPS interbank GIRO di mana-mana bank yang mengambil bahagian\n4. Perbankan internet",
  },
  {
    question: "Bolehkah saya menyelesaikan pinjaman lebih awal?",
    answer:
      "Ya. Anda akan menerima rebat berkanun menurut Akta Sewa Beli 1967, dikira seperti berikut: Rebat = [RP × (RP + 1)] / [OP × (OP + 1)] × Jumlah Caj Tempoh, di mana RP = Baki Tempoh (bulan) dan OP = Tempoh Asal (bulan).",
  },
  {
    question: "Motosikal jenis apakah yang layak untuk pembiayaan?",
    answer:
      "First Class Credit membiayai pelbagai jenis motosikal, sama ada baharu atau terpakai.",
  },
  {
    question: "Apakah yang berlaku jika saya terlepas bayaran?",
    answer:
      "Penalti bayaran lewat sebanyak 8% setahun atas jumlah tertunggak akan dikenakan, dikira secara harian. Hubungi Pasukan Kutipan kami lebih awal jika anda menghadapi kesukaran supaya kami dapat membincangkan pelan yang sesuai sebelum tindakan selanjutnya diambil.",
  },
  {
    question: "Bilakah First Class Credit boleh menarik balik motosikal saya?",
    answer:
      "Menurut undang-undang, pengambilan semula hanya boleh berlaku selepas anda gagal membayar dua (2) ansuran berturut-turut dan telah disampaikan notis Jadual Keempat (notis 21 hari).",
  },
];
