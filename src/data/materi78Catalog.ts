export type TopicStatus = "Completed" | "Incomplete" | "On Progress" | "Unavailable";

export type CategoryKey =
  | "BIOLOGI"
  | "FISIKA"
  | "KIMIA"
  | "MATEMATIKA"
  | "EKONOMI"
  | "GEOGRAFI"
  | "SEJARAH"
  | "BAHASA";

export interface MateriTopic {
  id: string;
  title: string;
  sectionTitle: string;
  moduleId: string;
  moduleTitle: string;
  category: CategoryKey;
  pdfUrl: string | null;
  status: TopicStatus;
  sourceUrl: string;
}

export interface MateriSection {
  id: string;
  title: string;
  topics: MateriTopic[];
}

export interface MateriModule {
  id: string;
  title: string;
  category: CategoryKey;
  sourceUrl: string;
  sections: MateriSection[];
}

export const CATEGORY_INFO: Record<CategoryKey, { label: string; desc: string }> = {
  "BIOLOGI": {
    "label": "Biologi",
    "desc": "Biologi dasar, mikrobiologi, sel, anatomi fisiologi, genetika, dan bioteknologi."
  },
  "FISIKA": {
    "label": "Fisika",
    "desc": "Fisika dasar, mekanika gerak & fluida, gelombang, listrik magnet, hingga fisika modern."
  },
  "KIMIA": {
    "label": "Kimia",
    "desc": "Struktur atom, stoikiometri, termokimia, larutan asam-basa, elektrokimia, dan kimia karbon."
  },
  "MATEMATIKA": {
    "label": "Matematika",
    "desc": "Logika, statistika, peluang, fungsi, trigonometri, geometri, dan kalkulus dasar."
  },
  "EKONOMI": {
    "label": "Ekonomi",
    "desc": "Kebutuhan, pasar, pendapatan nasional, perbankan, kebijakan fiskal-moneter, dan manajemen."
  },
  "GEOGRAFI": {
    "label": "Geografi",
    "desc": "Jagad raya, lithosfer, atmosfer, hidrosfer, biosfer, antroposfer, dan pelestarian lingkungan."
  },
  "SEJARAH": {
    "label": "Sejarah",
    "desc": "Masa praaksara, kerajaan Hindu-Buddha & Islam, kolonialisme, kemerdekaan, hingga Perang Dingin."
  },
  "BAHASA": {
    "label": "Bahasa Arab",
    "desc": "Huruf hijaiyah, kaidah isim & fi'il, mufradat, angka, waktu, dan percakapan (hiwaar)."
  }
};

export const CATEGORY_ORDER: CategoryKey[] = ["BIOLOGI","FISIKA","KIMIA","MATEMATIKA","EKONOMI","GEOGRAFI","SEJARAH","BAHASA"];

export const MATERI78_MODULES: MateriModule[] = [
  {
    "id": "biologi-1",
    "title": "BIOLOGI 1",
    "category": "BIOLOGI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/",
    "sections": [
      {
        "id": "biologi-1__sec-1",
        "title": "BIOLOGI DASAR",
        "topics": [
          {
            "id": "biologi-1__ilmu-biologi-1",
            "title": "ILMU BIOLOGI",
            "sectionTitle": "BIOLOGI DASAR",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__permasalahan-biologi-metode-ilmiah-2",
            "title": "PERMASALAHAN BIOLOGI & METODE ILMIAH",
            "sectionTitle": "BIOLOGI DASAR",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          }
        ]
      },
      {
        "id": "biologi-1__sec-2",
        "title": "BIOLOGI LINGKUNGAN",
        "topics": [
          {
            "id": "biologi-1__keanekaragaman-hayati-1",
            "title": "KEANEKARAGAMAN HAYATI",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__plantae-2",
            "title": "PLANTAE",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__animalia-3",
            "title": "ANIMALIA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/anima_bio1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__porifera-dan-coelenterata-4",
            "title": "PORIFERA DAN COELENTERATA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/porco_bio1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__vermes-5",
            "title": "VERMES",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/vermes_bio1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__arthropoda-6",
            "title": "ARTHROPODA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/arthro_bio1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__mollusca-7",
            "title": "MOLLUSCA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mollus_bio1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__echinodermata-8",
            "title": "ECHINODERMATA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/echin_bio1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__chordata-9",
            "title": "CHORDATA",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/chord_bio1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          },
          {
            "id": "biologi-1__ekosistem-10",
            "title": "EKOSISTEM",
            "sectionTitle": "BIOLOGI LINGKUNGAN",
            "moduleId": "biologi-1",
            "moduleTitle": "BIOLOGI 1",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "biologi-2",
    "title": "BIOLOGI 2",
    "category": "BIOLOGI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/",
    "sections": [
      {
        "id": "biologi-2__sec-1",
        "title": "MIKROBIOLOGI",
        "topics": [
          {
            "id": "biologi-2__virus-1",
            "title": "VIRUS",
            "sectionTitle": "MIKROBIOLOGI",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/virus_bio2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__monera-2",
            "title": "MONERA",
            "sectionTitle": "MIKROBIOLOGI",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/monera_bio2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__protista-3",
            "title": "PROTISTA",
            "sectionTitle": "MIKROBIOLOGI",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/protis_bio2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__fungi-4",
            "title": "FUNGI",
            "sectionTitle": "MIKROBIOLOGI",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/fungi_bio2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          }
        ]
      },
      {
        "id": "biologi-2__sec-2",
        "title": "BIOLOGI SEL DAN JARINGAN",
        "topics": [
          {
            "id": "biologi-2__sel-1",
            "title": "SEL",
            "sectionTitle": "BIOLOGI SEL DAN JARINGAN",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/sel_bio2_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__jaringan-tumbuhan-2",
            "title": "JARINGAN TUMBUHAN",
            "sectionTitle": "BIOLOGI SEL DAN JARINGAN",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__jaringan-hewan-3",
            "title": "JARINGAN HEWAN",
            "sectionTitle": "BIOLOGI SEL DAN JARINGAN",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/jarhw_bio2_6.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          }
        ]
      },
      {
        "id": "biologi-2__sec-3",
        "title": "ANATOMI DAN FISIOLOGI (I)",
        "topics": [
          {
            "id": "biologi-2__sistem-gerak-1",
            "title": "SISTEM GERAK",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/gerak_bio2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__sistem-sirkulasi-2",
            "title": "SISTEM SIRKULASI",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/sirku_bio2_7.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__makanan-3",
            "title": "MAKANAN",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/makan_bio2_8.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__sistem-pencernaan-4",
            "title": "SISTEM PENCERNAAN",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/pncer_bio2_7.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__sistem-pernapasan-5",
            "title": "SISTEM PERNAPASAN",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/perna_bio2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          },
          {
            "id": "biologi-2__sistem-organ-hewan-i-6",
            "title": "SISTEM ORGAN HEWAN (I)",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (I)",
            "moduleId": "biologi-2",
            "moduleTitle": "BIOLOGI 2",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/orga1_bio2_2.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "biologi-3",
    "title": "BIOLOGI 3",
    "category": "BIOLOGI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/",
    "sections": [
      {
        "id": "biologi-3__sec-1",
        "title": "ANATOMI DAN FISIOLOGI (II)",
        "topics": [
          {
            "id": "biologi-3__sistem-ekskresi-1",
            "title": "SISTEM EKSKRESI",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/ekskr_bio3_7.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-saraf-2",
            "title": "SISTEM SARAF",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/saraf_bio3_8.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-hormon-3",
            "title": "SISTEM HORMON",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hormon_bio3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-indra-4",
            "title": "SISTEM INDRA",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/indra_bio3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-reproduksi-5",
            "title": "SISTEM REPRODUKSI",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/repro_bio3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-imun-6",
            "title": "SISTEM IMUN",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/imun_bio3_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__sistem-organ-hewan-ii-7",
            "title": "SISTEM ORGAN HEWAN (II)",
            "sectionTitle": "ANATOMI DAN FISIOLOGI (II)",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          }
        ]
      },
      {
        "id": "biologi-3__sec-2",
        "title": "EMBRIOLOGI",
        "topics": [
          {
            "id": "biologi-3__pertumbuhan-dan-perkembangan-hewan-1",
            "title": "PERTUMBUHAN DAN PERKEMBANGAN HEWAN",
            "sectionTitle": "EMBRIOLOGI",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hwan_bio3_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__pertumbuhan-dan-perkembangan-tumbuhan-2",
            "title": "PERTUMBUHAN DAN PERKEMBANGAN TUMBUHAN",
            "sectionTitle": "EMBRIOLOGI",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/tumb_bio3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          }
        ]
      },
      {
        "id": "biologi-3__sec-3",
        "title": "METABOLISME",
        "topics": [
          {
            "id": "biologi-3__enzim-1",
            "title": "ENZIM",
            "sectionTitle": "METABOLISME",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/enzim_bio3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__katabolisme-2",
            "title": "KATABOLISME",
            "sectionTitle": "METABOLISME",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/katab_bio3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          },
          {
            "id": "biologi-3__anabolisme-3",
            "title": "ANABOLISME",
            "sectionTitle": "METABOLISME",
            "moduleId": "biologi-3",
            "moduleTitle": "BIOLOGI 3",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/anabo_bio3_41.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-3/"
          }
        ]
      }
    ]
  },
  {
    "id": "biologi-4",
    "title": "BIOLOGI 4",
    "category": "BIOLOGI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/",
    "sections": [
      {
        "id": "biologi-4__sec-1",
        "title": "GENETIKA",
        "topics": [
          {
            "id": "biologi-4__substansi-gen-1",
            "title": "SUBSTANSI GEN",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/subgen_bio4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          },
          {
            "id": "biologi-4__replikasi-dna-dan-sintesis-protein-2",
            "title": "REPLIKASI DNA DAN SINTESIS PROTEIN",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/rpsin_bio4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          },
          {
            "id": "biologi-4__pembelahan-sel-3",
            "title": "PEMBELAHAN SEL",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/sel_bio4_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          },
          {
            "id": "biologi-4__mutasi-4",
            "title": "MUTASI",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "On Progress",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          },
          {
            "id": "biologi-4__hereditas-5",
            "title": "HEREDITAS",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          },
          {
            "id": "biologi-4__teori-evolusi-6",
            "title": "TEORI EVOLUSI",
            "sectionTitle": "GENETIKA",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          }
        ]
      },
      {
        "id": "biologi-4__sec-2",
        "title": "BIOTEKNOLOGI",
        "topics": [
          {
            "id": "biologi-4__bioteknologi-1",
            "title": "BIOTEKNOLOGI",
            "sectionTitle": "BIOTEKNOLOGI",
            "moduleId": "biologi-4",
            "moduleTitle": "BIOLOGI 4",
            "category": "BIOLOGI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/biologi-4/"
          }
        ]
      }
    ]
  },
  {
    "id": "fisika-1",
    "title": "FISIKA 1",
    "category": "FISIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/",
    "sections": [
      {
        "id": "fisika-1__sec-1",
        "title": "FISIKA DASAR",
        "topics": [
          {
            "id": "fisika-1__besaran-dan-pengukuran-1",
            "title": "BESARAN DAN PENGUKURAN",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/besar_fis1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__vektor-2",
            "title": "VEKTOR",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/vektor_fis1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__kinematika-gerak-lurus-3",
            "title": "KINEMATIKA GERAK LURUS",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lurus_fis1_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__kinematika-gerak-melingkar-4",
            "title": "KINEMATIKA GERAK MELINGKAR",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__hukum-gerak-newton-5",
            "title": "HUKUM GERAK NEWTON",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/newton_fis1.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__optika-i-6",
            "title": "OPTIKA (I)",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/optik_fis1_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__alat-optik-7",
            "title": "ALAT OPTIK",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/altop_fis1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__suhu-8",
            "title": "SUHU",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/suhu_fis1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__kalor-9",
            "title": "KALOR",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kalor_fis1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          },
          {
            "id": "fisika-1__listrik-dinamis-10",
            "title": "LISTRIK DINAMIS",
            "sectionTitle": "FISIKA DASAR",
            "moduleId": "fisika-1",
            "moduleTitle": "FISIKA 1",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lidin_fis1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "fisika-2",
    "title": "FISIKA 2",
    "category": "FISIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/",
    "sections": [
      {
        "id": "fisika-2__sec-1",
        "title": "MEKANIKA GERAK (II)",
        "topics": [
          {
            "id": "fisika-2__gerak-dengan-analisis-vektor-1",
            "title": "GERAK DENGAN ANALISIS VEKTOR",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/gervek_fis2_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__gerak-parabola-2",
            "title": "GERAK PARABOLA",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/parab_fis2_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__hukum-gravitasi-3",
            "title": "HUKUM GRAVITASI",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/gravi_fis2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__gerak-harmonik-4",
            "title": "GERAK HARMONIK",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/harm_fis2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__usaha-dan-energi-5",
            "title": "USAHA DAN ENERGI",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__momentum-dan-impuls-6",
            "title": "MOMENTUM DAN IMPULS",
            "sectionTitle": "MEKANIKA GERAK (II)",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/moment_fis2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          }
        ]
      },
      {
        "id": "fisika-2__sec-2",
        "title": "MEKANIKA FLUIDA",
        "topics": [
          {
            "id": "fisika-2__fluida-statis-1",
            "title": "FLUIDA STATIS",
            "sectionTitle": "MEKANIKA FLUIDA",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/flsta_fis2_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          },
          {
            "id": "fisika-2__fluida-dinamis-2",
            "title": "FLUIDA DINAMIS",
            "sectionTitle": "MEKANIKA FLUIDA",
            "moduleId": "fisika-2",
            "moduleTitle": "FISIKA 2",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/fldin_fis2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "fisika-3",
    "title": "FISIKA 3",
    "category": "FISIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/",
    "sections": [
      {
        "id": "fisika-3__sec-1",
        "title": "FISIKA GELOMBANG",
        "topics": [
          {
            "id": "fisika-3__gelombang-1",
            "title": "GELOMBANG",
            "sectionTitle": "FISIKA GELOMBANG",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/glmb_fis3_6.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__gelombang-bunyi-2",
            "title": "GELOMBANG BUNYI",
            "sectionTitle": "FISIKA GELOMBANG",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/bunyi_fis3_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__gelombang-elektromagnetik-3",
            "title": "GELOMBANG ELEKTROMAGNETIK",
            "sectionTitle": "FISIKA GELOMBANG",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/glktro_fis3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__optika-ii-4",
            "title": "OPTIKA (II)",
            "sectionTitle": "FISIKA GELOMBANG",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/optik_fis3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          }
        ]
      },
      {
        "id": "fisika-3__sec-2",
        "title": "FISIKA LISTRIK",
        "topics": [
          {
            "id": "fisika-3__listrik-statis-1",
            "title": "LISTRIK STATIS",
            "sectionTitle": "FISIKA LISTRIK",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lista_fis3_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__induksi-magnet-2",
            "title": "INDUKSI MAGNET",
            "sectionTitle": "FISIKA LISTRIK",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mgnt_fis3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__induksi-elektromagnetik-3",
            "title": "INDUKSI ELEKTROMAGNETIK",
            "sectionTitle": "FISIKA LISTRIK",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/elmgn_fis3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          },
          {
            "id": "fisika-3__listrik-bolak-balik-4",
            "title": "LISTRIK BOLAK-BALIK",
            "sectionTitle": "FISIKA LISTRIK",
            "moduleId": "fisika-3",
            "moduleTitle": "FISIKA 3",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lisbo_fis3_2.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-3/"
          }
        ]
      }
    ]
  },
  {
    "id": "fisika-4",
    "title": "FISIKA 4",
    "category": "FISIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/",
    "sections": [
      {
        "id": "fisika-4__sec-1",
        "title": "FISIKA MODERN",
        "topics": [
          {
            "id": "fisika-4__gas-termodinamika-1",
            "title": "GAS & TERMODINAMIKA",
            "sectionTitle": "FISIKA MODERN",
            "moduleId": "fisika-4",
            "moduleTitle": "FISIKA 4",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/termo_fis4_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/"
          },
          {
            "id": "fisika-4__teori-kuantum-2",
            "title": "TEORI KUANTUM",
            "sectionTitle": "FISIKA MODERN",
            "moduleId": "fisika-4",
            "moduleTitle": "FISIKA 4",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kuant_fis4.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/"
          },
          {
            "id": "fisika-4__fisika-atom-3",
            "title": "FISIKA ATOM",
            "sectionTitle": "FISIKA MODERN",
            "moduleId": "fisika-4",
            "moduleTitle": "FISIKA 4",
            "category": "FISIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/atom_fis4.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/"
          },
          {
            "id": "fisika-4__fisika-nuklir-4",
            "title": "FISIKA NUKLIR",
            "sectionTitle": "FISIKA MODERN",
            "moduleId": "fisika-4",
            "moduleTitle": "FISIKA 4",
            "category": "FISIKA",
            "pdfUrl": null,
            "status": "On Progress",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/"
          },
          {
            "id": "fisika-4__teori-relativitas-5",
            "title": "TEORI RELATIVITAS",
            "sectionTitle": "FISIKA MODERN",
            "moduleId": "fisika-4",
            "moduleTitle": "FISIKA 4",
            "category": "FISIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/fisika-4/"
          }
        ]
      }
    ]
  },
  {
    "id": "kimia-1",
    "title": "KIMIA 1",
    "category": "KIMIA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/",
    "sections": [
      {
        "id": "kimia-1__sec-1",
        "title": "KIMIA DASAR",
        "topics": [
          {
            "id": "kimia-1__ilmu-kimia-1",
            "title": "ILMU KIMIA",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__struktur-atom-2",
            "title": "STRUKTUR ATOM",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__sistem-periodik-unsur-unsur-3",
            "title": "SISTEM PERIODIK UNSUR-UNSUR",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__sifat-tabel-periodik-4",
            "title": "SIFAT TABEL PERIODIK",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/sperio_kim1_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__bilangan-kuantum-5",
            "title": "BILANGAN KUANTUM",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/kuant_kim1_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__ikatan-kimia-6",
            "title": "IKATAN KIMIA",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2014/04/ikkim_kim1_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__bentuk-dan-interaksi-molekul-7",
            "title": "BENTUK DAN INTERAKSI MOLEKUL",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/bgmol_kim1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__tata-nama-senyawa-8",
            "title": "TATA NAMA SENYAWA",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/tnama_kim1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          },
          {
            "id": "kimia-1__hukum-dasar-kimia-dan-konsep-mol-9",
            "title": "HUKUM DASAR KIMIA DAN KONSEP MOL",
            "sectionTitle": "KIMIA DASAR",
            "moduleId": "kimia-1",
            "moduleTitle": "KIMIA 1",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hdmol_kim1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "kimia-2",
    "title": "KIMIA 2",
    "category": "KIMIA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/",
    "sections": [
      {
        "id": "kimia-2__sec-1",
        "title": "KIMIA FISIKA",
        "topics": [
          {
            "id": "kimia-2__termokimia-1",
            "title": "TERMOKIMIA",
            "sectionTitle": "KIMIA FISIKA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/termo_kim2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          },
          {
            "id": "kimia-2__laju-reaksi-2",
            "title": "LAJU REAKSI",
            "sectionTitle": "KIMIA FISIKA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lajur_kim2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          },
          {
            "id": "kimia-2__kesetimbangan-kimia-3",
            "title": "KESETIMBANGAN KIMIA",
            "sectionTitle": "KIMIA FISIKA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/stimb_kim2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          }
        ]
      },
      {
        "id": "kimia-2__sec-2",
        "title": "ELEKTROKIMIA",
        "topics": [
          {
            "id": "kimia-2__reaksi-redoks-1",
            "title": "REAKSI REDOKS",
            "sectionTitle": "ELEKTROKIMIA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/redoks_kim2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          },
          {
            "id": "kimia-2__penyetaraan-reaksi-redoks-2",
            "title": "PENYETARAAN REAKSI REDOKS",
            "sectionTitle": "ELEKTROKIMIA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          },
          {
            "id": "kimia-2__sel-elektrolisis-3",
            "title": "SEL ELEKTROLISIS",
            "sectionTitle": "ELEKTROKIMIA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/elekt_kim2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          },
          {
            "id": "kimia-2__sel-volta-4",
            "title": "SEL VOLTA",
            "sectionTitle": "ELEKTROKIMIA",
            "moduleId": "kimia-2",
            "moduleTitle": "KIMIA 2",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/volta_kim2_4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "kimia-3",
    "title": "KIMIA 3",
    "category": "KIMIA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/",
    "sections": [
      {
        "id": "kimia-3__sec-1",
        "title": "KIMIA LARUTAN",
        "topics": [
          {
            "id": "kimia-3__larutan-elektrolit-1",
            "title": "LARUTAN ELEKTROLIT",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lrtel_kim3_6.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__teori-asam-basa-2",
            "title": "TEORI ASAM-BASA",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/teoab_kim3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__larutan-asam-basa-3",
            "title": "LARUTAN ASAM-BASA",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/asam_kim3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__titrasi-asam-basa-4",
            "title": "TITRASI ASAM-BASA",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/trasab_kim3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__reaksi-dan-stoikiometri-larutan-5",
            "title": "REAKSI DAN STOIKIOMETRI LARUTAN",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/rlarut_kim3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__larutan-garam-dan-hidrolisis-6",
            "title": "LARUTAN GARAM DAN HIDROLISIS",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hdrli_kim3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__larutan-penyangga-7",
            "title": "LARUTAN PENYANGGA",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/larpe_kim3_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__kelarutan-8",
            "title": "KELARUTAN",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/ksp_kim3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__sifat-koligatif-larutan-9",
            "title": "SIFAT KOLIGATIF LARUTAN",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kolig_kim3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          },
          {
            "id": "kimia-3__kimia-koloid-10",
            "title": "KIMIA KOLOID",
            "sectionTitle": "KIMIA LARUTAN",
            "moduleId": "kimia-3",
            "moduleTitle": "KIMIA 3",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/koloid_kim3_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-3/"
          }
        ]
      }
    ]
  },
  {
    "id": "kimia-4",
    "title": "KIMIA 4",
    "category": "KIMIA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/",
    "sections": [
      {
        "id": "kimia-4__sec-1",
        "title": "KIMIA ORGANIK/KIMIA KARBON",
        "topics": [
          {
            "id": "kimia-4__hidrokarbon-1",
            "title": "HIDROKARBON",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/karbon_kim4_6.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__bahan-bakar-fosil-2",
            "title": "BAHAN BAKAR FOSIL",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mbumi_kim4_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__turunan-hidrokarbon-3",
            "title": "TURUNAN HIDROKARBON",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/thdro_kim4_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__benzena-4",
            "title": "BENZENA",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/benzen_kim4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__polimer-5",
            "title": "POLIMER",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/plimer_kim4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__biokimia-6",
            "title": "BIOKIMIA",
            "sectionTitle": "KIMIA ORGANIK/KIMIA KARBON",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/biokim_kim4_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          }
        ]
      },
      {
        "id": "kimia-4__sec-2",
        "title": "KIMIA UNSUR",
        "topics": [
          {
            "id": "kimia-4__kimia-unsur-1",
            "title": "KIMIA UNSUR",
            "sectionTitle": "KIMIA UNSUR",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kunsur_kim4_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__kimia-unsur-non-logam-2",
            "title": "KIMIA UNSUR NON-LOGAM",
            "sectionTitle": "KIMIA UNSUR",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kunsur1_kim4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__kimia-unsur-logam-3",
            "title": "KIMIA UNSUR LOGAM",
            "sectionTitle": "KIMIA UNSUR",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kunsur2_kim4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          },
          {
            "id": "kimia-4__kimia-unsur-radioaktif-4",
            "title": "KIMIA UNSUR RADIOAKTIF",
            "sectionTitle": "KIMIA UNSUR",
            "moduleId": "kimia-4",
            "moduleTitle": "KIMIA 4",
            "category": "KIMIA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kunsur3_kim4_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/kimia-4/"
          }
        ]
      }
    ]
  },
  {
    "id": "matematika-2",
    "title": "MATEMATIKA 2",
    "category": "MATEMATIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/",
    "sections": [
      {
        "id": "matematika-2__sec-1",
        "title": "ARITMATIKA",
        "topics": [
          {
            "id": "matematika-2__logika-matematika-1",
            "title": "LOGIKA MATEMATIKA",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/logik_mat2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__statistika-2",
            "title": "STATISTIKA",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/stati_mat2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__peluang-3",
            "title": "PELUANG",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__program-linear-4",
            "title": "PROGRAM LINEAR",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/linea_mat2_61.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__baris-dan-deret-5",
            "title": "BARIS DAN DERET",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/baris_mat2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__notasi-sigma-induksi-matematika-6",
            "title": "NOTASI SIGMA & INDUKSI MATEMATIKA",
            "sectionTitle": "ARITMATIKA",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          }
        ]
      },
      {
        "id": "matematika-2__sec-2",
        "title": "FUNGSI",
        "topics": [
          {
            "id": "matematika-2__fungsi-1",
            "title": "FUNGSI",
            "sectionTitle": "FUNGSI",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/fungs_mat2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          },
          {
            "id": "matematika-2__invers-dan-komposisi-fungsi-2",
            "title": "INVERS DAN KOMPOSISI FUNGSI",
            "sectionTitle": "FUNGSI",
            "moduleId": "matematika-2",
            "moduleTitle": "MATEMATIKA 2",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/invko_mat2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "matematika-3",
    "title": "MATEMATIKA 3",
    "category": "MATEMATIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/",
    "sections": [
      {
        "id": "matematika-3__sec-1",
        "title": "TRIGONOMETRI",
        "topics": [
          {
            "id": "matematika-3__trigonometri-dasar-1",
            "title": "TRIGONOMETRI DASAR",
            "sectionTitle": "TRIGONOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/trig1_mat3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__identitas-dan-persamaan-trigonometri-2",
            "title": "IDENTITAS DAN PERSAMAAN TRIGONOMETRI",
            "sectionTitle": "TRIGONOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/trig2_mat3_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__dalil-dalil-trigonometri-3",
            "title": "DALIL-DALIL TRIGONOMETRI",
            "sectionTitle": "TRIGONOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/trig3_mat3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          }
        ]
      },
      {
        "id": "matematika-3__sec-2",
        "title": "GEOMETRI",
        "topics": [
          {
            "id": "matematika-3__geometri-1",
            "title": "GEOMETRI",
            "sectionTitle": "GEOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/geomt_mat3.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__dimensi-tiga-2",
            "title": "DIMENSI TIGA",
            "sectionTitle": "GEOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__matriks-3",
            "title": "MATRIKS",
            "sectionTitle": "GEOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/matr_mat3_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__transformasi-geometri-4",
            "title": "TRANSFORMASI GEOMETRI",
            "sectionTitle": "GEOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/trfgeo_mat3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          },
          {
            "id": "matematika-3__vektor-5",
            "title": "VEKTOR",
            "sectionTitle": "GEOMETRI",
            "moduleId": "matematika-3",
            "moduleTitle": "MATEMATIKA 3",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/vektor_mat3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-3/"
          }
        ]
      }
    ]
  },
  {
    "id": "matematika-4",
    "title": "MATEMATIKA 4",
    "category": "MATEMATIKA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/",
    "sections": [
      {
        "id": "matematika-4__sec-1",
        "title": "KALKULUS DASAR",
        "topics": [
          {
            "id": "matematika-4__limit-1",
            "title": "LIMIT",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/limit_mat4_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__turunan-2",
            "title": "TURUNAN",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/diff_mat41.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__penerapan-turunan-3",
            "title": "PENERAPAN TURUNAN",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/diffp_mat4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__integral-4",
            "title": "INTEGRAL",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__penerapan-integral-5",
            "title": "PENERAPAN INTEGRAL",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__aljabar-ii-6",
            "title": "ALJABAR (II)",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__lingkaran-7",
            "title": "LINGKARAN",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/lingk_mat4_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          },
          {
            "id": "matematika-4__sistem-persamaan-polinom-8",
            "title": "SISTEM PERSAMAAN POLINOM",
            "sectionTitle": "KALKULUS DASAR",
            "moduleId": "matematika-4",
            "moduleTitle": "MATEMATIKA 4",
            "category": "MATEMATIKA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/polin_mat4.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/matematika-4/"
          }
        ]
      }
    ]
  },
  {
    "id": "ekonomi-1",
    "title": "EKONOMI 1",
    "category": "EKONOMI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/",
    "sections": [
      {
        "id": "ekonomi-1__sec-1",
        "title": "EKONOMI 1",
        "topics": [
          {
            "id": "ekonomi-1__kebutuhan-dan-kelangkaan-1",
            "title": "KEBUTUHAN DAN KELANGKAAN",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/butuh_eko1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__permasalahan-ekonomi-2",
            "title": "PERMASALAHAN EKONOMI",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mslek_eko1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__sistem-perekonomian-3",
            "title": "SISTEM PEREKONOMIAN",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/steko_eko1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__konsumsi-4",
            "title": "KONSUMSI",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__produksi-5",
            "title": "PRODUKSI",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__permintaan-dan-penawaran-6",
            "title": "PERMINTAAN DAN PENAWARAN",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/pnwrn_eko1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__bentuk-bentuk-pasar-7",
            "title": "BENTUK-BENTUK PASAR",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/pasar_eko1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          },
          {
            "id": "ekonomi-1__ekonomi-mikro-dan-makro-8",
            "title": "EKONOMI MIKRO DAN MAKRO",
            "sectionTitle": "EKONOMI 1",
            "moduleId": "ekonomi-1",
            "moduleTitle": "EKONOMI 1",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "ekonomi-2",
    "title": "EKONOMI 2",
    "category": "EKONOMI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/",
    "sections": [
      {
        "id": "ekonomi-2__sec-1",
        "title": "EKONOMI 2",
        "topics": [
          {
            "id": "ekonomi-2__pendapatan-nasional-1",
            "title": "PENDAPATAN NASIONAL",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/pndpt_eko2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__inflasi-dan-indeks-harga-2",
            "title": "INFLASI DAN INDEKS HARGA",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/infih_eko2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__konsumsi-dan-investasi-3",
            "title": "KONSUMSI DAN INVESTASI",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__uang-4",
            "title": "UANG",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/uang_eko2_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__perbankan-5",
            "title": "PERBANKAN",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/bank_eko2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__kebijakan-moneter-6",
            "title": "KEBIJAKAN MONETER",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mnter_eko2_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__pertumbuhan-dan-pembangunan-ekonomi-7",
            "title": "PERTUMBUHAN DAN PEMBANGUNAN EKONOMI",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          },
          {
            "id": "ekonomi-2__ketenagakerjaan-dan-pengangguran-8",
            "title": "KETENAGAKERJAAN DAN PENGANGGURAN",
            "sectionTitle": "EKONOMI 2",
            "moduleId": "ekonomi-2",
            "moduleTitle": "EKONOMI 2",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/kerja_eko2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "ekonomi-3",
    "title": "EKONOMI 3",
    "category": "EKONOMI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/",
    "sections": [
      {
        "id": "ekonomi-3__sec-1",
        "title": "EKONOMI 3",
        "topics": [
          {
            "id": "ekonomi-3__apbn-dan-apbd-1",
            "title": "APBN DAN APBD",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/apbnd_eko3_2.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__kebijakan-fiskal-2",
            "title": "KEBIJAKAN FISKAL",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/fiskal_eko3_1.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__pasar-modal-3",
            "title": "PASAR MODAL",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/modal_eko3_1.pdf",
            "status": "Incomplete",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__perdagangan-internasional-4",
            "title": "PERDAGANGAN INTERNASIONAL",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__devisa-dan-pembayaran-internasional-5",
            "title": "DEVISA DAN PEMBAYARAN INTERNASIONAL",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__manajemen-6",
            "title": "MANAJEMEN",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__badan-usaha-7",
            "title": "BADAN USAHA",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          },
          {
            "id": "ekonomi-3__koperasi-dan-kewirausahaan-8",
            "title": "KOPERASI DAN KEWIRAUSAHAAN",
            "sectionTitle": "EKONOMI 3",
            "moduleId": "ekonomi-3",
            "moduleTitle": "EKONOMI 3",
            "category": "EKONOMI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/ekonomi-3/"
          }
        ]
      }
    ]
  },
  {
    "id": "geografi-1",
    "title": "GEOGRAFI 1",
    "category": "GEOGRAFI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/",
    "sections": [
      {
        "id": "geografi-1__sec-1",
        "title": "GEOGRAFI DASAR",
        "topics": [
          {
            "id": "geografi-1__ilmu-geografi-1",
            "title": "ILMU GEOGRAFI",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/ilgeo_geo1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__jagad-raya-dan-tata-surya-2",
            "title": "JAGAD RAYA DAN TATA SURYA",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__lithosfer-3",
            "title": "LITHOSFER",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/litho_geo1_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__gempa-bumi-4",
            "title": "GEMPA BUMI",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/gempa_geo1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__pedosfer-5",
            "title": "PEDOSFER",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/pedos_geo1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__atmosfer-6",
            "title": "ATMOSFER",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/atmos_geo1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          },
          {
            "id": "geografi-1__hidrosfer-7",
            "title": "HIDROSFER",
            "sectionTitle": "GEOGRAFI DASAR",
            "moduleId": "geografi-1",
            "moduleTitle": "GEOGRAFI 1",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hidro_geo1_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "geografi-2",
    "title": "GEOGRAFI 2",
    "category": "GEOGRAFI",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-2/",
    "sections": [
      {
        "id": "geografi-2__sec-1",
        "title": "GEOGRAFI MASYARAKAT DAN LINGKUNGAN",
        "topics": [
          {
            "id": "geografi-2__biosfer-1",
            "title": "BIOSFER",
            "sectionTitle": "GEOGRAFI MASYARAKAT DAN LINGKUNGAN",
            "moduleId": "geografi-2",
            "moduleTitle": "GEOGRAFI 2",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/biosf_geo2_21.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-2/"
          },
          {
            "id": "geografi-2__antroposfer-2",
            "title": "ANTROPOSFER",
            "sectionTitle": "GEOGRAFI MASYARAKAT DAN LINGKUNGAN",
            "moduleId": "geografi-2",
            "moduleTitle": "GEOGRAFI 2",
            "category": "GEOGRAFI",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/antro_geo2_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-2/"
          },
          {
            "id": "geografi-2__sumber-daya-alam-3",
            "title": "SUMBER DAYA ALAM",
            "sectionTitle": "GEOGRAFI MASYARAKAT DAN LINGKUNGAN",
            "moduleId": "geografi-2",
            "moduleTitle": "GEOGRAFI 2",
            "category": "GEOGRAFI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-2/"
          },
          {
            "id": "geografi-2__pemanfaatan-dan-pelestarian-lingkungan-4",
            "title": "PEMANFAATAN DAN PELESTARIAN LINGKUNGAN",
            "sectionTitle": "GEOGRAFI MASYARAKAT DAN LINGKUNGAN",
            "moduleId": "geografi-2",
            "moduleTitle": "GEOGRAFI 2",
            "category": "GEOGRAFI",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/geografi-2/"
          }
        ]
      }
    ]
  },
  {
    "id": "sejarah-umum",
    "title": "SEJARAH UMUM",
    "category": "SEJARAH",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/",
    "sections": [
      {
        "id": "sejarah-umum__sec-1",
        "title": "SEJARAH UMUM",
        "topics": [
          {
            "id": "sejarah-umum__ilmu-sejarah-1",
            "title": "ILMU SEJARAH",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/1-ilmu-sejarah.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__tradisi-sejarah-masa-pra-aksara-dan-aksara-2",
            "title": "TRADISI SEJARAH MASA PRA AKSARA DAN AKSARA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/2-tradisi-sejarah-masa-pra-aksara-dan-aksara.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__manusia-purba-masa-prasejarah-di-indonesia-3",
            "title": "MANUSIA PURBA & MASA PRASEJARAH DI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/3-manusia-purba-dan-masa-prasejarah-di-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__kehidupan-awal-masyarakat-indonesia-4",
            "title": "KEHIDUPAN AWAL MASYARAKAT INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/4-kehidupan-awal-masyarakat-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__awal-perkembangan-hindu-buddha-5",
            "title": "AWAL & PERKEMBANGAN HINDU BUDDHA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/5-awal-dan-perkembangan-hindu-buddha.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__kerajaan-hindu-buddha-di-indonesia-6",
            "title": "KERAJAAN HINDU BUDDHA DI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/6-kerajaan-hindu-buddha-di-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__awal-perkembangan-islam-7",
            "title": "AWAL & PERKEMBANGAN ISLAM",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/7-awal-dan-perkembangan-islam.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__kerajaan-islam-di-indonesia-8",
            "title": "KERAJAAN ISLAM DI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/8-kerajaan-islam-di-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__kolonialisme-dan-imperialisme-9",
            "title": "KOLONIALISME DAN IMPERIALISME",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/9-kolonialisme-dan-imperialisme.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__pendudukan-jepang-di-indonesia-10",
            "title": "PENDUDUKAN JEPANG DI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/10-pendudukan-jepang-di-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__nasionalisme-di-indonesia-11",
            "title": "NASIONALISME DI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/11-nasionalisme-di-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__kemerdekaan-dan-proklamasi-indonesia-12",
            "title": "KEMERDEKAAN DAN PROKLAMASI INDONESIA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/12-kemerdekaan-dan-proklamasi-indonesia.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__perjuangan-mempertahankan-kemerdekaan-13",
            "title": "PERJUANGAN MEMPERTAHANKAN KEMERDEKAAN",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/13-perjuangan-mempertahankan-kemerdekaan.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__masa-orde-lama-14",
            "title": "MASA ORDE LAMA",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/14-masa-orde-lama.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__masa-orde-baru-15",
            "title": "MASA ORDE BARU",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__masa-reformasi-16",
            "title": "MASA REFORMASI",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          },
          {
            "id": "sejarah-umum__masa-perang-dingin-17",
            "title": "MASA PERANG DINGIN",
            "sectionTitle": "SEJARAH UMUM",
            "moduleId": "sejarah-umum",
            "moduleTitle": "SEJARAH UMUM",
            "category": "SEJARAH",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/17-masa-perang-dingin.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/sejarah-umum/"
          }
        ]
      }
    ]
  },
  {
    "id": "arab-1",
    "title": "BAHASA ARAB 1",
    "category": "BAHASA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/",
    "sections": [
      {
        "id": "arab-1__sec-1",
        "title": "BAHASA ARAB 1",
        "topics": [
          {
            "id": "arab-1__huruf-hijaiyah-dan-bahasa-arab-1",
            "title": "HURUF HIJAIYAH DAN BAHASA ARAB",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__isim-dan-istifham-2",
            "title": "ISIM DAN ISTIFHAM",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/isim_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__dhomir-dan-fi-il-3",
            "title": "DHOMIR DAN FI'IL",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/dhom_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__al-arqaamul-arabiyyati-4",
            "title": "AL-ARQAAMUL 'ARABIYYATI",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/raqm_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__ayyamul-usbu-5",
            "title": "AYYAMUL USBU'",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/ayya_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__as-sa-ah-6",
            "title": "AS-SA'AH",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/assa_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__mufradat-i-7",
            "title": "MUFRADAT (I)",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mufr1_arb1_5.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__mufradat-ii-8",
            "title": "MUFRADAT (II)",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mufr2_arb1_2.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          },
          {
            "id": "arab-1__hiwaar-9",
            "title": "HIWAAR",
            "sectionTitle": "BAHASA ARAB 1",
            "moduleId": "arab-1",
            "moduleTitle": "BAHASA ARAB 1",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/hiwr_arb1_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-1/"
          }
        ]
      }
    ]
  },
  {
    "id": "arab-2",
    "title": "BAHASA ARAB 2",
    "category": "BAHASA",
    "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-2/",
    "sections": [
      {
        "id": "arab-2__sec-1",
        "title": "BAHASA ARAB 2",
        "topics": [
          {
            "id": "arab-2__ash-shalatul-jamaa-ati-1",
            "title": "ASH-SHALATUL JAMAA'ATI",
            "sectionTitle": "BAHASA ARAB 2",
            "moduleId": "arab-2",
            "moduleTitle": "BAHASA ARAB 2",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/shalat_arb2_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-2/"
          },
          {
            "id": "arab-2__harakatul-muruur-2",
            "title": "HARAKATUL MURUUR",
            "sectionTitle": "BAHASA ARAB 2",
            "moduleId": "arab-2",
            "moduleTitle": "BAHASA ARAB 2",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/murur_arb2_3.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-2/"
          },
          {
            "id": "arab-2__mufradat-3",
            "title": "MUFRADAT",
            "sectionTitle": "BAHASA ARAB 2",
            "moduleId": "arab-2",
            "moduleTitle": "BAHASA ARAB 2",
            "category": "BAHASA",
            "pdfUrl": "https://materi78.wordpress.com/wp-content/uploads/2013/06/mufr_arb2_1.pdf",
            "status": "Completed",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-2/"
          },
          {
            "id": "arab-2__hiwaar-4",
            "title": "HIWAAR",
            "sectionTitle": "BAHASA ARAB 2",
            "moduleId": "arab-2",
            "moduleTitle": "BAHASA ARAB 2",
            "category": "BAHASA",
            "pdfUrl": null,
            "status": "Unavailable",
            "sourceUrl": "https://materi78.wordpress.com/2013/06/25/arab-2/"
          }
        ]
      }
    ]
  }
];
