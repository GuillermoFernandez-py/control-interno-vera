// =========================================================================
// MÓDULO 3: CONTROL DE FLOTA Y RENDIMIENTO DE COMBUSTIBLE (L/100 KM)
// =========================================================================

const PARAMETROS_FLOTA_DEFECTO = [
  { movil: "01", desc: "BFA-828 SCANIA 113-360", permitido: 33.5, tipo: "CAMION" },
  { movil: "03", desc: "CHAPA PARAGUAYA IVECO", permitido: 35.0, tipo: "CAMION" },
  { movil: "04", desc: "BDP-927 MERCEDES 1938", permitido: 35.0, tipo: "CAMION" },
  { movil: "05", desc: "BDV-476 MERCEDES 1938", permitido: 35.0, tipo: "CAMION" },
  { movil: "06", desc: "CBG-235 CAMION VOLVO", permitido: 32.0, tipo: "CAMION" },
  { movil: "07", desc: "BFO-049 MERCEDES ATEGO 1726", permitido: 23.0, tipo: "CAMION" },
  { movil: "08", desc: "BGD-256 VOLKSWAGEN 17280", permitido: 23.0, tipo: "CAMION" },
  { movil: "09", desc: "BGP-991 VOLKSWAGEN 17280", permitido: 23.0, tipo: "CAMION" },
  { movil: "11", desc: "BBE-922 MERCEDES 710", permitido: 16.0, tipo: "CAMIONETA" },
  { movil: "12", desc: "BGO-649 CAMIONETA TOYOTA HILUX", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "13", desc: "BGG-840 SCANIA 113-360", permitido: 32.0, tipo: "CAMION" },
  { movil: "14", desc: "CEV-176 CAMIONETA TOYOTA HILUX", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "15", desc: "AAH-296 CAMIONETA MITSUBISHI L200", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "16", desc: "AAH-297 CAMIONETA MITSUBISHI L200", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "17", desc: "AAL-665 CAMIONETA MITSUBISHI L200", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "18", desc: "AAL-666 CAMIONETA MITSUBISHI L200", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "20", desc: "BHE-385 CAMIONETA TOYOTA HILUX", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "22", desc: "AAR-780 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "23", desc: "AAU-247 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "24", desc: "BNF-905 CAMIONETA MAZDA BT50", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "25", desc: "AAX-522 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "26", desc: "AAX-715 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "27", desc: "AAX-716 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "28", desc: "AAX-720 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "30", desc: "ABK-942 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "31", desc: "ABK-943 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "32", desc: "ABK-944 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "33", desc: "ABK-945 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "34", desc: "ABK-946 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "35", desc: "ABK-947 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "36", desc: "ABK-948 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "37", desc: "ABK-949 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "38", desc: "ABK-950 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "39", desc: "ABK-951 CAMIONETA NISSAN FRONTIER", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "40", desc: "AEE-843 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "41", desc: "AEE-844 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "42", desc: "AEE-845 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "44", desc: "AEE-847 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "45", desc: "AEE-848 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "46", desc: "AEE-849 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "47", desc: "AEE-850 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "48", desc: "AEE-851 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "49", desc: "AEE-852 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "50", desc: "AEE-853 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "51", desc: "AEE-854 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "52", desc: "AEE-855 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "53", desc: "AEE-856 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "54", desc: "AEE-857 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "55", desc: "AEE-858 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "56", desc: "AEE-859 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "57", desc: "AEE-860 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "58", desc: "AEE-861 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "59", desc: "AEE-862 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "60", desc: "AEE-863 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "61", desc: "AEE-864 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "62", desc: "AEE-865 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "63", desc: "AEE-866 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "64", desc: "AEE-867 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "65", desc: "AEE-868 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "66", desc: "AEE-869 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "67", desc: "AEE-870 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "68", desc: "AEE-871 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "69", desc: "AEE-872 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "70", desc: "AEE-873 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "71", desc: "AEE-874 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "72", desc: "AEE-875 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "73", desc: "AEE-876 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "74", desc: "AEE-877 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "75", desc: "AEE-878 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "76", desc: "AEE-879 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "77", desc: "AEE-880 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "78", desc: "AEE-881 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "79", desc: "AEE-882 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "80", desc: "AEE-883 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "81", desc: "AEE-884 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "82", desc: "AEE-885 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "83", desc: "AEE-886 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "84", desc: "AEE-887 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "85", desc: "AEE-888 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "86", desc: "AEE-889 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "87", desc: "AEE-890 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "88", desc: "AEE-891 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "89", desc: "AEE-892 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "90", desc: "AEE-893 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "91", desc: "AEE-894 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "92", desc: "AEE-895 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "93", desc: "AEE-896 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "94", desc: "AEE-897 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "95", desc: "AEE-898 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "96", desc: "AEE-899 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "97", desc: "AEE-900 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "98", desc: "AEE-901 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "99", desc: "AEE-902 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "100", desc: "AEE-903 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "101", desc: "AEE-904 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "102", desc: "AEE-905 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "103", desc: "AEE-906 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "104", desc: "AEE-907 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "105", desc: "AEE-908 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "106", desc: "AEE-909 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "107", desc: "AEE-910 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "108", desc: "AEE-911 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "109", desc: "AEE-912 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "110", desc: "AEE-913 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "111", desc: "AEE-914 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "112", desc: "AEE-915 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "113", desc: "AEE-916 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "114", desc: "AEE-917 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "115", desc: "AEE-918 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "116", desc: "AEE-919 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "117", desc: "AEE-920 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "118", desc: "AEE-921 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "119", desc: "AEE-922 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "120", desc: "AEE-923 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "121", desc: "AEE-924 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "122", desc: "AEE-925 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "123", desc: "AEE-926 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "124", desc: "AEE-927 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "125", desc: "AEE-928 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "126", desc: "AEE-929 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "127", desc: "AEE-930 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "128", desc: "AEE-931 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "129", desc: "AEE-932 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "130", desc: "AEE-933 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "131", desc: "AEE-934 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "132", desc: "AEE-935 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "133", desc: "AEE-936 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "134", desc: "AEE-937 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "135", desc: "AEE-938 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "136", desc: "AEE-939 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "137", desc: "AEE-940 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "138", desc: "AEE-941 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "139", desc: "AEE-942 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "140", desc: "AEE-943 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "141", desc: "AEE-944 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "142", desc: "AEE-945 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "143", desc: "AEE-946 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "144", desc: "AEE-947 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "145", desc: "AEE-948 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "146", desc: "AEE-949 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "147", desc: "AEE-950 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "148", desc: "AEE-951 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "149", desc: "AEE-952 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "150", desc: "AEE-953 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "151", desc: "AEE-954 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "152", desc: "AEE-955 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "153", desc: "AEE-956 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "154", desc: "AEE-957 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "155", desc: "AEE-958 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "156", desc: "AEE-959 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "157", desc: "AEE-960 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "158", desc: "AEE-961 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "159", desc: "AEE-962 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "160", desc: "AEE-963 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "161", desc: "AEE-964 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "162", desc: "AEE-965 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "163", desc: "AEE-966 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "164", desc: "AEE-967 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "165", desc: "AEE-968 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "166", desc: "AEE-969 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "167", desc: "AEE-970 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "168", desc: "AEE-971 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "169", desc: "AEE-972 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "170", desc: "AEE-973 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "171", desc: "AEE-974 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "172", desc: "AEE-975 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "173", desc: "AEE-976 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "174", desc: "AEE-977 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "175", desc: "AEE-978 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "176", desc: "AEE-979 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "177", desc: "AEE-980 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "178", desc: "AEE-981 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "179", desc: "AEE-982 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "180", desc: "AEE-983 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "181", desc: "AEE-984 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "182", desc: "AEE-985 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "183", desc: "AEE-986 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "184", desc: "AEE-987 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "185", desc: "AEE-988 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "186", desc: "AEE-989 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "187", desc: "AEE-990 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "188", desc: "AEE-991 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "189", desc: "AEE-992 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "190", desc: "AEE-993 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "191", desc: "AEE-994 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "192", desc: "AEE-995 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "193", desc: "AEE-996 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "194", desc: "AEE-997 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "195", desc: "AEE-998 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "196", desc: "AEE-999 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "197", desc: "AEF-000 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "198", desc: "AEF-001 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "199", desc: "AEF-002 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "200", desc: "AEF-003 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "201", desc: "AEF-004 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "202", desc: "AEF-005 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "203", desc: "AEF-006 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "204", desc: "AEF-007 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "205", desc: "AEF-008 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "206", desc: "AEF-009 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "207", desc: "AEF-010 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "208", desc: "AEF-011 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "209", desc: "AEF-012 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "210", desc: "AEF-013 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "211", desc: "AEF-014 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "212", desc: "AEF-015 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "213", desc: "AEF-016 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "214", desc: "AEF-017 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "215", desc: "AEF-018 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "216", desc: "AEF-019 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "217", desc: "AEF-020 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "218", desc: "AEF-021 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "219", desc: "AEF-022 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "220", desc: "AEF-023 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "221", desc: "AEF-024 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "222", desc: "AEF-025 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "223", desc: "AEF-026 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "224", desc: "AEF-027 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "225", desc: "AEF-028 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "226", desc: "AEF-029 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "227", desc: "AEF-030 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "228", desc: "AEF-031 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "229", desc: "AEF-032 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "230", desc: "AEF-033 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "231", desc: "AEF-034 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "232", desc: "AEF-035 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "233", desc: "AEF-036 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "234", desc: "AEF-037 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "235", desc: "AEF-038 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "236", desc: "AEF-039 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "237", desc: "AEF-040 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "238", desc: "AEF-041 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "239", desc: "AEF-042 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "240", desc: "AEF-043 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "241", desc: "AEF-044 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "242", desc: "AEF-045 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "243", desc: "AEF-046 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "244", desc: "AEF-047 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "245", desc: "AEF-048 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "246", desc: "AEF-049 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "247", desc: "AEF-050 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "248", desc: "AEF-051 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "249", desc: "AEF-052 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "250", desc: "AEF-053 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "251", desc: "AEF-054 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "252", desc: "AEF-055 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "253", desc: "AEF-056 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "254", desc: "AEF-057 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "255", desc: "AEF-058 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "256", desc: "AEF-059 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "257", desc: "AEF-060 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "258", desc: "AEF-061 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "259", desc: "AEF-062 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "260", desc: "AEF-063 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "261", desc: "AEF-064 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "262", desc: "AEF-065 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "263", desc: "AEF-066 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "264", desc: "AEF-067 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "265", desc: "AEF-068 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "266", desc: "AEF-069 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "267", desc: "AEF-070 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "268", desc: "AEF-071 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "269", desc: "AEF-072 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "270", desc: "AEF-073 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "271", desc: "AEF-074 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "272", desc: "AEF-075 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "273", desc: "AEF-076 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "274", desc: "AEF-077 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "275", desc: "AEF-078 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "276", desc: "AEF-079 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "277", desc: "AEF-080 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "278", desc: "AEF-081 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "279", desc: "AEF-082 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "280", desc: "AEF-083 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "281", desc: "AEF-084 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "282", desc: "AEF-085 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "283", desc: "AEF-086 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "284", desc: "AEF-087 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "285", desc: "AEF-088 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "286", desc: "AEF-089 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "287", desc: "AEF-090 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "288", desc: "AEF-091 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "289", desc: "AEF-092 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "290", desc: "AEF-093 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "291", desc: "AEF-094 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "292", desc: "AEF-095 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "293", desc: "AEF-096 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "294", desc: "AEF-097 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "295", desc: "AEF-098 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "296", desc: "AEF-099 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "297", desc: "AEF-100 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "298", desc: "AEF-101 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "299", desc: "AEF-102 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "300", desc: "AEF-103 CAMIONETA NISSAN NAVARA", permitido: 11.0, tipo: "CAMIONETA" },
  { movil: "301", desc: "GRÚA HORQUILLA / MONTACARGAS", permitido: 0, tipo: "GRUA" },
  { movil: "302", desc: "GRÚA HORQUILLA / MONTACARGAS", permitido: 0, tipo: "GRUA" },
  { movil: "303", desc: "GRÚA HORQUILLA / MONTACARGAS", permitido: 0, tipo: "GRUA" },
  { movil: "304", desc: "GRÚA HORQUILLA / MONTACARGAS", permitido: 0, tipo: "GRUA" },
  { movil: "305", desc: "GRÚA HORQUILLA / MONTACARGAS", permitido: 0, tipo: "GRUA" }
];

let parametrosFlota = [];
let tabCombustibleActual = "detalle";
let datosCombPendientesImport = null;

// Variables para filtros rápidos de búsqueda
let textoBusquedaCombustible = "";
let textoBusquedaParametrosFlota = "";

// Autofiltros estilo Excel para la tabla de Combustible
let filtrosExcelComb = {};
let ordenExcelComb = { col: null, dir: null };
let columnaFiltroCombAbierta = null;

const ORDEN_MESES_COMB = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function normalizarClaveTexto(txt) {
  return String(txt || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenerColSeguro(fila, candidatos) {
  if (typeof obtenerCol === "function") {
    return obtenerCol(fila, candidatos);
  }
  if (!fila || typeof fila !== "object") return undefined;
  const claves = Object.keys(fila);
  for (const cand of candidatos) {
    const cNorm = normalizarClaveTexto(cand);
    const matchExacto = claves.find(k => normalizarClaveTexto(k) === cNorm);
    if (matchExacto !== undefined) return fila[matchExacto];
  }
  for (const cand of candidatos) {
    const cNorm = normalizarClaveTexto(cand);
    const matchParcial = claves.find(k => normalizarClaveTexto(k).includes(cNorm));
    if (matchParcial !== undefined) return fila[matchParcial];
  }
  return undefined;
}

function compararClavesFlota(a, b) {
  const strA = String(a ?? "");
  const strB = String(b ?? "");
  const esNumA = /^\d+$/.test(strA);
  const esNumB = /^\d+$/.test(strB);
  if (esNumA && esNumB) return Number(strA) - Number(strB);
  if (esNumA && !esNumB) return -1;
  if (!esNumA && esNumB) return 1;
  return strA.localeCompare(strB, "es", { numeric: true });
}

function formatearNumeroPY(num, decimales = 2) {
  const n = Number(num || 0);
  return n.toLocaleString("es-PY", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales
  });
}

function formatearEnteroPY(num) {
  return Math.round(Number(num || 0)).toLocaleString("es-PY");
}

function formatearMovilNumero(val) {
  const txt = String(val ?? "").trim();
  const match = txt.match(/(\d+)/);
  if (!match) return txt.toUpperCase();
  const num = parseInt(match[1], 10);
  return num < 10 ? "0" + num : String(num);
}

function normalizarClaveMovil(val) {
  const txt = String(val ?? "").trim();
  const match = txt.match(/(\d+)/);
  if (match) return String(parseInt(match[1], 10));
  return txt.toUpperCase();
}

function normalizarNombreMes(val) {
  const s = normalizarClaveTexto(val);
  if (!s) return "";
  const mapa = {
    "1": "Enero", "01": "Enero", "ene": "Enero", "enero": "Enero",
    "2": "Febrero", "02": "Febrero", "feb": "Febrero", "febrero": "Febrero",
    "3": "Marzo", "03": "Marzo", "mar": "Marzo", "marzo": "Marzo",
    "4": "Abril", "04": "Abril", "abr": "Abril", "abril": "Abril",
    "5": "Mayo", "05": "Mayo", "may": "Mayo", "mayo": "Mayo",
    "6": "Junio", "06": "Junio", "jun": "Junio", "junio": "Junio",
    "7": "Julio", "07": "Julio", "jul": "Julio", "julio": "Julio",
    "8": "Agosto", "08": "Agosto", "ago": "Agosto", "agosto": "Agosto",
    "9": "Septiembre", "09": "Septiembre", "sep": "Septiembre", "set": "Septiembre", "septiembre": "Septiembre", "setiembre": "Septiembre",
    "10": "Octubre", "oct": "Octubre", "octubre": "Octubre",
    "11": "Noviembre", "nov": "Noviembre", "noviembre": "Noviembre",
    "12": "Diciembre", "dic": "Diciembre", "diciembre": "Diciembre"
  };
  if (mapa[s]) return mapa[s];
  const mesAnio = s.match(/^([a-z]+)\s+20\d{2}$/);
  if (mesAnio && mapa[mesAnio[1]]) return mapa[mesAnio[1]];
  const mIso = s.match(/\d{4}[-/](\d{1,2})/);
  if (mIso && mapa[String(parseInt(mIso[1], 10))]) return mapa[String(parseInt(mIso[1], 10))];
  const mLat = s.match(/^\d{1,2}[-/](\d{1,2})[-/]\d{2,4}$/);
  if (mLat && mapa[String(parseInt(mLat[2], 10))]) return mapa[String(parseInt(mLat[2], 10))];
  return String(val).trim();
}

function extraerAnioRegistro(reg) {
  if (reg && reg.anio !== undefined && reg.anio !== null && String(reg.anio).trim() !== "") {
    const mAnio = String(reg.anio).trim().match(/\b(20\d{2})\b/);
    if (mAnio) return mAnio[1];
  }
  const candidatos = [reg?.fecha, reg?.periodo, reg?.mes, reg?.created_at];
  for (const c of candidatos) {
    if (!c) continue;
    const m = String(c).match(/\b(20\d{2})\b/);
    if (m) return m[1];
  }
  return "2026";
}

function obtenerAniosDisponiblesComb() {
  const setAnios = new Set(["2026"]);
  (registrosCombustible || []).forEach(r => {
    const a = extraerAnioRegistro(r);
    if (a) setAnios.add(String(a));
  });
  return Array.from(setAnios).sort((a, b) => Number(b) - Number(a));
}

function poblarSelectoresAnioComb() {
  const anios = obtenerAniosDisponiblesComb();
  const ids = ["filtroAnioComb", "filtroKpiCombAnio"];
  ids.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const valorPrevio = sel.value || "TODOS";
    sel.innerHTML = `<option value="TODOS">Todos los años</option>` +
      anios.map(a => `<option value="${a}">${a}</option>`).join("");
    if (valorPrevio === "TODOS" || anios.includes(valorPrevio)) {
      sel.value = valorPrevio;
    } else {
      sel.value = "TODOS";
    }
  });
}

window.sincronizarFiltroAnioComb = (origen) => {
  const selTabla = document.getElementById("filtroAnioComb");
  const selKpi = document.getElementById("filtroKpiCombAnio");
  if (origen === "tabla" && selTabla && selKpi) {
    selKpi.value = selTabla.value;
  } else if (origen === "kpi" && selKpi && selTabla) {
    selTabla.value = selKpi.value;
  }
  if (tabCombustibleActual === "kpis") {
    renderKpisCombustible();
  } else {
    renderTablaCombustibleDetalle();
  }
};

function parsearNumeroFlexible(val) {
  if (typeof val === "number") return isFinite(val) ? val : 0;
  if (val === null || val === undefined) return 0;
  let s = String(val).trim();
  if (!s) return 0;
  s = s.replace(/Gs\.?/gi, "").replace(/PYG/gi, "").replace(/\s+/g, "");
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) {
    s = s.replace(/,/g, "");
  } else {
    s = s.replace(",", ".");
  }
  const n = Number(s);
  return isFinite(n) ? n : 0;
}

function inferirTipoFlota(movil, desc, permitido) {
  const mNum = parseInt(normalizarClaveMovil(movil), 10);
  const dUp = String(desc || "").toUpperCase();
  if (dUp.includes("GRUA") || dUp.includes("GRÚA") || dUp.includes("MONTACARGAS") || dUp.includes("HOROMETRO") || dUp.includes("HORÓMETRO") || (!isNaN(mNum) && mNum >= 301 && mNum <= 310) || Number(permitido) === 0) {
    return "GRUA";
  }
  if (dUp.includes("CAMION") || dUp.includes("SCANIA") || dUp.includes("VOLVO") || dUp.includes("MERCEDES") || dUp.includes("IVECO") || dUp.includes("ATEGO") || dUp.includes("VOLKSWAGEN") || (!isNaN(mNum) && mNum >= 1 && mNum <= 10)) {
    return "CAMION";
  }
  return "CAMIONETA";
}

async function cargarParametrosFlota() {
  try {
    const { data, error } = await supabaseClient.from("combustible_parametros").select("*");
    if (!error && data && data.length > 0) {
      const mapa = new Map();
      PARAMETROS_FLOTA_DEFECTO.forEach(p => mapa.set(normalizarClaveMovil(p.movil), { ...p }));
      data.forEach(d => {
        const clave = normalizarClaveMovil(d.movil);
        const desc = d.descripcion || mapa.get(clave)?.desc || `MÓVIL ${formatearMovilNumero(d.movil)}`;
        const perm = Number(d.permitido ?? mapa.get(clave)?.permitido ?? 11.0);
        mapa.set(clave, {
          movil: formatearMovilNumero(d.movil),
          desc,
          permitido: perm,
          tipo: d.tipo || inferirTipoFlota(d.movil, desc, perm)
        });
      });
      parametrosFlota = Array.from(mapa.values());
      return;
    }
  } catch (e) {}

  const guardados = localStorage.getItem("mv_parametros_flota_v1");
  if (guardados) {
    try {
      const parsed = JSON.parse(guardados);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parametrosFlota = parsed.map(p => ({
          ...p,
          tipo: p.tipo || inferirTipoFlota(p.movil, p.desc, p.permitido)
        }));
        return;
      }
    } catch (e) {}
  }
  parametrosFlota = PARAMETROS_FLOTA_DEFECTO.map(p => ({ ...p }));
}

function guardarParametrosLocal() {
  localStorage.setItem("mv_parametros_flota_v1", JSON.stringify(parametrosFlota));
}

function obtenerParametroMovil(movil) {
  const clave = normalizarClaveMovil(movil);
  return parametrosFlota.find(p => normalizarClaveMovil(p.movil) === clave) || null;
}

function calcularMetricasCombustible(reg) {
  const movNum = formatearMovilNumero(reg.movil);
  const param = obtenerParametroMovil(reg.movil);
  const desc = reg.descripcion || param?.desc || `MÓVIL ${movNum}`;
  const equipoHoras = /gr[uú]a|crane|montacargas|generador|hor[oó]metro/i.test(desc);
  const tipoFlota = equipoHoras ? "GRUA" : (param?.tipo || inferirTipoFlota(reg.movil, desc, reg.permitido));
  const anio = extraerAnioRegistro(reg);
  const mes = normalizarNombreMes(reg.mes);

  const kmRaw = parsearNumeroFlexible(reg.distancia_km);
  const litros = parsearNumeroFlexible(reg.litros);
  const precioRaw = parsearNumeroFlexible(reg.precio);
  const importeRaw = parsearNumeroFlexible(reg.importe_gs);

  const tieneKm = kmRaw > 0;
  const km = tieneKm ? kmRaw : 0;

  let importe = importeRaw;
  let precio = precioRaw;
  if (importe <= 0 && litros > 0 && precio > 0) {
    importe = litros * precio;
  } else if (precio <= 0 && litros > 0 && importe > 0) {
    precio = importe / litros;
  }

  let permitido = (reg.permitido !== undefined && reg.permitido !== null && reg.permitido !== "")
    ? parsearNumeroFlexible(reg.permitido)
    : (param ? parsearNumeroFlexible(param.permitido) : 11.0);

  if (tipoFlota === "GRUA" && permitido === 11.0 && !param) {
    permitido = 0;
  }

  const esGruaSinKm = tipoFlota === "GRUA" || permitido <= 0 || !tieneKm || litros <= 0;

  let rendReal = 0;
  let desvio = 0;
  let litrosDesvio = 0;
  let estado = "SIN KM";
  let impactoGs = 0;

  if (esGruaSinKm) {
    rendReal = 0;
    desvio = 0;
    litrosDesvio = 0;
    estado = tipoFlota === "GRUA" ? "GRÚA / HORÓMETRO" : !tieneKm ? "SIN KM" : "REVISAR";
    impactoGs = 0;
  } else {
    rendReal = (litros / km) * 100;
    const desvioBruto = rendReal - permitido;

    if (desvioBruto > 0.25) {
      estado = "EXCEDIDO";
      desvio = desvioBruto;
      litrosDesvio = (desvio / 100) * km;
      impactoGs = litrosDesvio * precio;
    } else if (desvioBruto < -0.25) {
      estado = "AHORRO";
      desvio = desvioBruto;
      litrosDesvio = (desvio / 100) * km;
      impactoGs = litrosDesvio * precio;
    } else {
      estado = "EN RANGO";
      desvio = 0;
      litrosDesvio = 0;
      impactoGs = 0;
    }
  }

  return {
    movNum,
    desc,
    tipoFlota,
    anio,
    mes,
    km,
    tieneKm,
    esGruaSinKm,
    litros,
    rendReal,
    permitido,
    desvio,
    litrosDesvio,
    estado,
    precio,
    importe,
    impactoGs
  };
}

function obtenerRegistrosCombFiltradosPorAnio() {
  const selAnio = document.getElementById("filtroAnioComb")?.value || "TODOS";
  if (selAnio === "TODOS") return registrosCombustible || [];
  return (registrosCombustible || []).filter(r => extraerAnioRegistro(r) === selAnio);
}

function obtenerFilasCombustibleFiltradasYOrdenadas() {
  const baseAnio = obtenerRegistrosCombFiltradosPorAnio();

  let filas = baseAnio
    .map(r => ({ raw: r, m: calcularMetricasCombustible(r) }))
    .filter(({ raw, m }) => {
      if (textoBusquedaCombustible) {
        const matchBusq =
          m.movNum.toLowerCase().includes(textoBusquedaCombustible) ||
          m.desc.toLowerCase().includes(textoBusquedaCombustible) ||
          m.mes.toLowerCase().includes(textoBusquedaCombustible);
        if (!matchBusq) return false;
      }
      for (const [colKey, setVals] of Object.entries(filtrosExcelComb)) {
        const valStr = String(obtenerValorColumnaComb(m, raw, colKey) ?? "");
        if (!setVals.has(valStr)) return false;
      }
      return true;
    });

  if (ordenExcelComb.col && ordenExcelComb.dir) {
    const factor = ordenExcelComb.dir === "ASC" ? 1 : -1;
    const colKey = ordenExcelComb.col;
    filas.sort((a, b) => {
      const vA = obtenerValorColumnaComb(a.m, a.raw, colKey);
      const vB = obtenerValorColumnaComb(b.m, b.raw, colKey);
      if (colKey === "mes") {
        const iA = ORDEN_MESES_COMB.indexOf(String(vA));
        const iB = ORDEN_MESES_COMB.indexOf(String(vB));
        if (iA >= 0 && iB >= 0) return (iA - iB) * factor;
      }
      const nA = Number(vA);
      const nB = Number(vB);
      if (!isNaN(nA) && !isNaN(nB) && String(vA) !== "" && String(vB) !== "") {
        return (nA - nB) * factor;
      }
      return String(vA).localeCompare(String(vB), "es", { numeric: true }) * factor;
    });
  } else {
    filas.sort((a, b) => {
      const mA = ORDEN_MESES_COMB.indexOf(a.m.mes);
      const mB = ORDEN_MESES_COMB.indexOf(b.m.mes);
      if (mA !== mB) return (mA === -1 ? 99 : mA) - (mB === -1 ? 99 : mB);
      return compararClavesFlota(normalizarClaveMovil(a.m.movNum), normalizarClaveMovil(b.m.movNum));
    });
  }

  return filas;
}

window.cambiarTabCombustible = (tab) => {
  tabCombustibleActual = tab;
  ["detalle", "kpis", "resumen", "parametros"].forEach(t => {
    const view = document.getElementById("view-comb-" + t);
    const btn = document.getElementById("tab-comb-" + t);
    if (view) view.classList.toggle("hidden", t !== tab);
    if (btn) {
      btn.className = t === tab
        ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#0275d8] text-white shadow-sm"
        : "px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-700 hover:bg-slate-100";
    }
  });
  renderCombustible();
};

window.renderCombustible = () => {
  poblarSelectoresAnioComb();
  const kpiReg = document.getElementById("kpiCombReg");
  if (kpiReg) kpiReg.textContent = (registrosCombustible || []).length;

  if (tabCombustibleActual === "detalle") {
    renderTablaCombustibleDetalle();
  } else if (tabCombustibleActual === "kpis") {
    renderKpisCombustible();
  } else if (tabCombustibleActual === "resumen") {
    renderTablaCombustibleResumen();
  } else if (tabCombustibleActual === "parametros") {
    renderParametrosFlota();
  }
};

function obtenerValorColumnaComb(m, reg, colKey) {
  switch (colKey) {
    case "movil": return m.movNum;
    case "descripcion": return m.desc;
    case "anio": return m.anio;
    case "mes": return m.mes;
    case "distancia_km": return m.km;
    case "litros": return m.litros;
    case "rend_real": return m.esGruaSinKm ? -1 : m.rendReal;
    case "permitido": return m.permitido;
    case "desvio": return m.esGruaSinKm ? 0 : m.desvio;
    case "litros_desvio": return m.litrosDesvio;
    case "estado": return m.estado;
    case "precio": return m.precio;
    case "importe_gs": return m.importe;
    case "impacto_gs": return m.impactoGs;
    default: return reg[colKey] ?? "";
  }
}

function formatearEtiquetaFiltroComb(colKey, val) {
  if (val === "" || val === null || val === undefined) return "(Vacío)";
  if (colKey === "mes") {
    const idx = ORDEN_MESES_COMB.indexOf(String(val));
    return idx >= 0 ? `${String(idx + 1).padStart(2, "0")} - ${val}` : String(val);
  }
  if (colKey === "rend_real" && Number(val) < 0) return "N/A (Grúa / Sin km)";
  if (["distancia_km", "litros", "rend_real", "permitido", "desvio", "litros_desvio"].includes(colKey)) {
    return formatearNumeroPY(val, 2);
  }
  if (["precio", "importe_gs", "impacto_gs"].includes(colKey)) {
    return "Gs. " + formatearEnteroPY(val);
  }
  return String(val);
}

function actualizarIndicadoresBotonesComb() {
  const keys = [
    "movil", "descripcion", "anio", "mes", "distancia_km", "litros",
    "rend_real", "permitido", "desvio", "litros_desvio", "estado",
    "precio", "importe_gs", "impacto_gs"
  ];
  keys.forEach(k => {
    const btn = document.getElementById("btnCombFilter-" + k);
    if (!btn) return;
    const tieneFiltro = !!filtrosExcelComb[k];
    const tieneOrden = ordenExcelComb.col === k;
    if (tieneFiltro) {
      btn.textContent = "🔽";
      btn.className = "no-print px-1 py-0.5 rounded bg-amber-300 text-slate-950 border border-amber-500 text-[10px] leading-none font-extrabold";
    } else if (tieneOrden) {
      btn.textContent = ordenExcelComb.dir === "ASC" ? "▲" : "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-emerald-300 text-slate-950 border border-emerald-500 text-[10px] leading-none font-extrabold";
    } else {
      btn.textContent = "▼";
      btn.className = "no-print px-1 py-0.5 rounded bg-white/20 hover:bg-white/35 text-[10px] leading-none text-white";
    }
  });
}

window.abrirFiltroExcelComb = (event, colKey, titulo) => {
  event.stopPropagation();
  const pop = document.getElementById("combExcelFilterPopover");
  if (!pop) return;

  if (columnaFiltroCombAbierta === colKey && !pop.classList.contains("hidden")) {
    cerrarFiltroExcelComb();
    return;
  }

  columnaFiltroCombAbierta = colKey;
  document.getElementById("combExcelFilterTitle").textContent = titulo;
  document.getElementById("combExcelFilterSearch").value = "";

  const baseRegistros = obtenerRegistrosCombFiltradosPorAnio();
  const valoresUnicos = Array.from(new Set(baseRegistros.map(r => {
    const m = calcularMetricasCombustible(r);
    return String(obtenerValorColumnaComb(m, r, colKey) ?? "");
  })));

  valoresUnicos.sort((a, b) => {
    if (colKey === "mes") {
      const iA = ORDEN_MESES_COMB.indexOf(a);
      const iB = ORDEN_MESES_COMB.indexOf(b);
      if (iA >= 0 && iB >= 0) return iA - iB;
    }
    const nA = Number(a);
    const nB = Number(b);
    if (a !== "" && b !== "" && !isNaN(nA) && !isNaN(nB)) return nA - nB;
    return a.localeCompare(b, "es", { numeric: true });
  });

  const seleccionActual = filtrosExcelComb[colKey] || null;
  const listEl = document.getElementById("combExcelFilterList");

  listEl.innerHTML = valoresUnicos.map(val => {
    const checked = (!seleccionActual || seleccionActual.has(val)) ? "checked" : "";
    const etiqueta = formatearEtiquetaFiltroComb(colKey, val);
    const valEsc = val.replace(/"/g, "&quot;");
    return `
      <label class="comb-filter-option flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-slate-100 cursor-pointer" data-search="${etiqueta.toLowerCase()}">
        <input type="checkbox" class="comb-filter-cb rounded border-slate-300" value="${valEsc}" ${checked} onchange="sincronizarSelectAllComb()">
        <span class="truncate">${etiqueta}</span>
      </label>
    `;
  }).join("");

  sincronizarSelectAllComb();

  const rect = event.currentTarget.getBoundingClientRect();
  pop.classList.remove("hidden");
  const popWidth = 256;
  const leftPos = Math.min(window.innerWidth - popWidth - 12, Math.max(12, rect.left - popWidth + 28));
  pop.style.top = `${Math.min(window.innerHeight - 320, rect.bottom + 4)}px`;
  pop.style.left = `${leftPos}px`;
};

window.cerrarFiltroExcelComb = () => {
  const pop = document.getElementById("combExcelFilterPopover");
  if (pop) pop.classList.add("hidden");
  columnaFiltroCombAbierta = null;
};

window.filtrarCheckboxesExcelComb = () => {
  const q = (document.getElementById("combExcelFilterSearch")?.value || "").trim().toLowerCase();
  document.querySelectorAll("#combExcelFilterList .comb-filter-option").forEach(lbl => {
    const txt = lbl.getAttribute("data-search") || "";
    lbl.style.display = txt.includes(q) ? "flex" : "none";
  });
};

window.toggleSelectAllExcelComb = (marcado) => {
  document.querySelectorAll("#combExcelFilterList .comb-filter-option").forEach(lbl => {
    if (lbl.style.display !== "none") {
      const cb = lbl.querySelector(".comb-filter-cb");
      if (cb) cb.checked = marcado;
    }
  });
};

window.sincronizarSelectAllComb = () => {
  const all = Array.from(document.querySelectorAll("#combExcelFilterList .comb-filter-cb"));
  const selAll = document.getElementById("combExcelFilterSelectAll");
  if (selAll && all.length > 0) {
    selAll.checked = all.every(cb => cb.checked);
  }
};

window.aplicarFiltroExcelComb = () => {
  if (!columnaFiltroCombAbierta) return;
  const cbs = Array.from(document.querySelectorAll("#combExcelFilterList .comb-filter-cb"));
  const marcados = cbs.filter(cb => cb.checked).map(cb => cb.value);

  if (marcados.length === cbs.length) {
    delete filtrosExcelComb[columnaFiltroCombAbierta];
  } else {
    filtrosExcelComb[columnaFiltroCombAbierta] = new Set(marcados);
  }
  cerrarFiltroExcelComb();
  renderCombustible();
};

window.limpiarColumnaExcelComb = () => {
  if (!columnaFiltroCombAbierta) return;
  delete filtrosExcelComb[columnaFiltroCombAbierta];
  if (ordenExcelComb.col === columnaFiltroCombAbierta) {
    ordenExcelComb = { col: null, dir: null };
  }
  cerrarFiltroExcelComb();
  renderCombustible();
};

window.ordenarDesdeExcelComb = (dir) => {
  if (!columnaFiltroCombAbierta) return;
  ordenExcelComb = { col: columnaFiltroCombAbierta, dir };
  cerrarFiltroExcelComb();
  renderCombustible();
};

window.limpiarFiltrosCombustible = () => {
  filtrosExcelComb = {};
  ordenExcelComb = { col: null, dir: null };
  textoBusquedaCombustible = "";
  const inpBusq = document.querySelector('#view-comb-detalle input[placeholder*="Buscar"]');
  if (inpBusq) inpBusq.value = "";
  const selAnio = document.getElementById("filtroAnioComb");
  if (selAnio) selAnio.value = "TODOS";
  const selKpiAnio = document.getElementById("filtroKpiCombAnio");
  if (selKpiAnio) selKpiAnio.value = "TODOS";
  if (typeof limpiarTodosLosAutofiltrosGlobales === "function") {
    limpiarTodosLosAutofiltrosGlobales();
  }
  renderCombustible();
};

document.addEventListener("click", (e) => {
  const pop = document.getElementById("combExcelFilterPopover");
  if (!pop || pop.classList.contains("hidden")) return;
  if (!pop.contains(e.target) && !e.target.closest('[id^="btnCombFilter-"]')) {
    cerrarFiltroExcelComb();
  }
});

window.filtrarBusquedaCombustible = (texto) => {
  textoBusquedaCombustible = String(texto || "").trim().toLowerCase();
  renderCombustible();
};

function renderTablaCombustibleDetalle() {
  const tbody = document.getElementById("tablaCombustibleDetalle");
  if (!tbody) return;
  actualizarIndicadoresBotonesComb();

  const filas = obtenerFilasCombustibleFiltradasYOrdenadas();
  const mv4Sum = fn => filas.reduce((s,{m}) => s+fn(m),0);
  mv4SetComb([filas.length, formatearNumeroPY(mv4Sum(m=>m.litros),2), formatearEnteroPY(mv4Sum(m=>m.importe)), formatearEnteroPY(mv4Sum(m=>m.estado === "EXCEDIDO" ? Math.max(0,m.impactoGs):0)), formatearEnteroPY(mv4Sum(m=>m.estado === "AHORRO" ? Math.max(0,-m.impactoGs):0)), filas.filter(({m})=>m.estado === "EXCEDIDO").length]);


  if (filas.length === 0) {
    tbody.innerHTML = `<tr><td colspan="15" class="py-8 text-center text-slate-500">No hay registros de combustible que coincidan con el filtro.</td></tr>`;
    return;
  }

  let totKm = 0, totLitros = 0, totLitrosDesv = 0, totImporte = 0, totImpacto = 0;

  const htmlFilas = filas.map(({ raw, m }) => {
    totKm += m.km;
    totLitros += m.litros;
    totLitrosDesv += m.litrosDesvio;
    totImporte += m.importe;
    totImpacto += m.impactoGs;

    let badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">${m.estado}</span>`;
    let colorDesvio = "text-slate-700";
    let colorImpacto = "text-slate-700";

    if (m.estado === "EXCEDIDO") {
      badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300">⚠️ EXCEDIDO</span>`;
      colorDesvio = "text-red-600 font-bold";
      colorImpacto = "text-red-600 font-bold";
    } else if (m.estado === "AHORRO") {
      badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">✅ AHORRO</span>`;
      colorDesvio = "text-emerald-700 font-bold";
      colorImpacto = "text-emerald-700 font-bold";
    } else if (m.estado === "EN RANGO") {
      badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300">● EN RANGO</span>`;
    } else if (m.estado === "GRÚA / HORÓMETRO") {
      badgeEstado = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">🏗️ GRÚA</span>`;
    }

    const rendTxt = m.esGruaSinKm ? `<span class="text-slate-400 italic">N/A</span>` : formatearNumeroPY(m.rendReal, 2);
    const desvioTxt = m.esGruaSinKm ? `<span class="text-slate-400">-</span>` : ((m.desvio > 0 ? "+" : "") + formatearNumeroPY(m.desvio, 2));
    const litrosDesvTxt = (m.litrosDesvio > 0 ? "+" : "") + formatearNumeroPY(m.litrosDesvio, 2) + " L";
    const impactoTxt = (m.impactoGs > 0 ? "+" : "") + formatearEnteroPY(m.impactoGs);

    return `
      <tr class="hover:bg-blue-50/40">
        <td class="py-2 px-2 text-center font-extrabold text-[#04218a] border-r border-slate-100">${m.movNum}</td>
        <td class="py-2 px-2.5 font-medium text-slate-800 border-r border-slate-100">${m.desc}</td>
        <td class="py-2 px-2 text-center text-xs font-semibold text-slate-600 border-r border-slate-100">${m.anio}</td>
        <td class="py-2 px-2 font-semibold text-slate-700 border-r border-slate-100">${m.mes}</td>
        <td class="py-2 px-2 text-right font-mono border-r border-slate-100">${m.tieneKm ? formatearEnteroPY(m.km) : '<span class="text-amber-700 font-semibold">0</span>'}</td>
        <td class="py-2 px-2 text-right font-mono font-semibold border-r border-slate-100">${formatearNumeroPY(m.litros, 2)}</td>
        <td class="py-2 px-2 text-right font-mono border-r border-slate-100">${rendTxt}</td>
        <td class="py-2 px-2 text-right font-mono text-slate-600 border-r border-slate-100">${m.permitido > 0 ? formatearNumeroPY(m.permitido, 1) : '<span class="text-slate-400">0</span>'}</td>
        <td class="py-2 px-2 text-right font-mono border-r border-slate-100 ${colorDesvio}">${desvioTxt}</td>
        <td class="py-2 px-2 text-right font-mono border-r border-slate-100 ${colorDesvio}">${litrosDesvTxt}</td>
        <td class="py-2 px-2 text-center border-r border-slate-100">${badgeEstado}</td>
        <td class="py-2 px-2 text-right font-mono text-slate-600 border-r border-slate-100">${m.precio > 0 ? formatearEnteroPY(m.precio) : '-'}</td>
        <td class="py-2 px-2 text-right font-mono font-bold text-slate-800 border-r border-slate-100">${formatearEnteroPY(m.importe)}</td>
        <td class="py-2 px-2 text-right font-mono border-r border-slate-100 ${colorImpacto}">${impactoTxt}</td>
        <td class="no-print py-2 px-1.5 text-center">
          <button type="button" onclick="eliminarRegistroCombustible('${raw.id}')" class="text-red-500 hover:text-red-700 font-bold text-xs" title="Eliminar registro">✕</button>
        </td>
      </tr>`;
  }).join("");

  const valid = filas.filter(({m})=>!m.esGruaSinKm);
  const validKm = valid.reduce((a,{m})=>a+m.km,0);
  const rendPromGeneral = validKm > 0 ? valid.reduce((a,{m})=>a+m.litros,0)/validKm*100 : 0;
  const colorTotImpacto = totImpacto > 0 ? "text-red-700" : (totImpacto < 0 ? "text-emerald-700" : "text-slate-900");

  const filaTotales = `
    <tr class="bg-amber-100/90 border-t-2 border-[#04218a] font-extrabold text-slate-900 text-xs">
      <td colspan="4" class="py-2.5 px-3 text-right uppercase tracking-wide text-[#04218a] border-r border-amber-300">
        TOTALES FILTRADOS (${filas.length} REGISTROS):
      </td>
      <td class="py-2.5 px-2 text-right font-mono border-r border-amber-300">${formatearEnteroPY(totKm)}</td>
      <td class="py-2.5 px-2 text-right font-mono border-r border-amber-300">${formatearNumeroPY(totLitros, 2)}</td>
      <td class="py-2.5 px-2 text-right font-mono text-[#04218a] border-r border-amber-300" title="Rendimiento ponderado: (Litros / Km) * 100">${rendPromGeneral > 0 ? formatearNumeroPY(rendPromGeneral, 2) : '-'}</td>
      <td class="py-2.5 px-2 text-center text-slate-500 border-r border-amber-300">-</td>
      <td class="py-2.5 px-2 text-center text-slate-500 border-r border-amber-300">-</td>
      <td class="py-2.5 px-2 text-right font-mono border-r border-amber-300 ${totLitrosDesv > 0 ? 'text-red-700' : (totLitrosDesv < 0 ? 'text-emerald-700' : '')}">${(totLitrosDesv > 0 ? "+" : "") + formatearNumeroPY(totLitrosDesv, 2)} L</td>
      <td class="py-2.5 px-2 text-center border-r border-amber-300">-</td>
      <td class="py-2.5 px-2 text-center text-slate-500 border-r border-amber-300">-</td>
      <td class="py-2.5 px-2 text-right font-mono text-slate-900 border-r border-amber-300">${formatearEnteroPY(totImporte)}</td>
      <td class="py-2.5 px-2 text-right font-mono border-r border-amber-300 ${colorTotImpacto}">${(totImpacto > 0 ? "+" : "") + formatearEnteroPY(totImpacto)}</td>
      <td class="no-print py-2.5 px-1.5"></td>
    </tr>
  `;

  tbody.innerHTML = htmlFilas + filaTotales;
}

// =========================================================================
// TABLERO GERENCIAL DE KPIS DE COMBUSTIBLE
// =========================================================================
function poblarFiltroMovilKpiComb() {
  const sel = document.getElementById("filtroKpiCombMovil");
  if (!sel) return;
  const valorActual = sel.value || "TODOS";

  const mapaMoviles = new Map();
  (registrosCombustible || []).forEach(r => {
    const m = calcularMetricasCombustible(r);
    if (!mapaMoviles.has(m.movNum)) {
      mapaMoviles.set(m.movNum, `${m.movNum} — ${m.desc}`);
    }
  });

  const ordenados = Array.from(mapaMoviles.entries()).sort((a, b) =>
    compararClavesFlota(normalizarClaveMovil(a[0]), normalizarClaveMovil(b[0]))
  );

  sel.innerHTML = `<option value="TODOS">Todos los móviles (${ordenados.length})</option>` +
    ordenados.map(([num, label]) => `<option value="${num}">${label}</option>`).join("");

  if (valorActual === "TODOS" || mapaMoviles.has(valorActual)) {
    sel.value = valorActual;
  } else {
    sel.value = "TODOS";
  }
}

window.resetearFiltrosKpiComb = () => {
  const fAnio = document.getElementById("filtroKpiCombAnio");
  const fMes = document.getElementById("filtroKpiCombMes");
  const fTipo = document.getElementById("filtroKpiCombTipo");
  const fMov = document.getElementById("filtroKpiCombMovil");
  const fTablaAnio = document.getElementById("filtroAnioComb");
  if (fAnio) fAnio.value = "TODOS";
  if (fMes) fMes.value = "TODOS";
  if (fTipo) fTipo.value = "TODOS";
  if (fMov) fMov.value = "TODOS";
  if (fTablaAnio) fTablaAnio.value = "TODOS";
  renderKpisCombustible();
};

function resumirMetricasConjunto(listaMetricas) {
  let gasto = 0, litros = 0, km = 0, litrosDesv = 0, sobrecostoGs = 0, ahorroGs = 0, impactoNetoGs = 0;
  let evaluables = 0, enRango = 0, excedidos = 0, gruas = 0;
  const movilesUnicos = new Set();

  listaMetricas.forEach(m => {
    gasto += m.importe;
    litros += m.litros;
    km += m.km;
    litrosDesv += m.litrosDesvio;
    impactoNetoGs += m.impactoGs;
    movilesUnicos.add(m.movNum);

    if (m.impactoGs > 0) sobrecostoGs += m.impactoGs;
    else if (m.impactoGs < 0) ahorroGs += Math.abs(m.impactoGs);

    if (m.esGruaSinKm) {
      gruas++;
    } else {
      evaluables++;
      if (m.estado === "EXCEDIDO") excedidos++;
      else enRango++;
    }
  });

  const cumplimientoPct = evaluables > 0 ? (enRango / evaluables) * 100 : 100;
  const precioProm = litros > 0 ? gasto / litros : 0;
  const costoKm = km > 0 ? gasto / km : 0;
  const validKm = listaMetricas.filter(m=>!m.esGruaSinKm).reduce((a,m)=>a+m.km,0);
  const rendPonderado = validKm > 0 ? listaMetricas.filter(m=>!m.esGruaSinKm).reduce((a,m)=>a+m.litros,0)/validKm*100 : 0;

  return {
    gasto,
    litros,
    km,
    litrosDesv,
    sobrecostoGs,
    ahorroGs,
    impactoNetoGs,
    evaluables,
    enRango,
    excedidos,
    gruas,
    unidadesUnicas: movilesUnicos.size,
    cumplimientoPct,
    precioProm,
    costoKm,
    rendPonderado
  };
}

function formatearVariacionPct(actual, anterior, invertirColor = false) {
  if (!anterior || anterior <= 0) return "";
  const pct = ((actual - anterior) / anterior) * 100;
  if (Math.abs(pct) < 0.1) return `<span class="text-slate-400">0.0%</span>`;
  const sube = pct > 0;
  const esPositivoVisual = invertirColor ? !sube : sube;
  const clase = esPositivoVisual ? "text-emerald-700" : "text-red-600";
  const flecha = sube ? "▲" : "▼";
  return `<span class="${clase}">${flecha} ${Math.abs(pct).toFixed(1)}%</span>`;
}

function renderKpisCombustible() {
  poblarFiltroMovilKpiComb();

  const fAnio = document.getElementById("filtroKpiCombAnio")?.value || "TODOS";
  const fMes = document.getElementById("filtroKpiCombMes")?.value || "TODOS";
  const fTipo = document.getElementById("filtroKpiCombTipo")?.value || "TODOS";
  const fMov = document.getElementById("filtroKpiCombMovil")?.value || "TODOS";

  const todosCalculados = (registrosCombustible || []).map(r => ({ raw: r, m: calcularMetricasCombustible(r) }));

  const filtrados = todosCalculados.filter(({ m }) => {
    if (fAnio !== "TODOS" && m.anio !== fAnio) return false;
    if (fMes !== "TODOS" && m.mes !== fMes) return false;
    if (fTipo !== "TODOS" && m.tipoFlota !== fTipo) return false;
    if (fMov !== "TODOS" && m.movNum !== fMov) return false;
    return true;
  });

  const listaM = filtrados.map(x => x.m);
  const res = resumirMetricasConjunto(listaM);

  const sinKmNoGrua = listaM.filter(m => m.tipoFlota !== "GRUA" && !m.tieneKm);
  const alertaBox = document.getElementById("alertaAuditoriaCombKpi");
  const alertaTxt = document.getElementById("textoAuditoriaCombKpi");
  if (alertaBox && alertaTxt) {
    if (sinKmNoGrua.length > 0) {
      const litrosSinKm = sinKmNoGrua.reduce((acc, x) => acc + x.litros, 0);
      alertaBox.classList.remove("hidden");
      alertaTxt.textContent = `Existen ${sinKmNoGrua.length} registro(s) con carga de combustible (${formatearNumeroPY(litrosSinKm, 1)} L) sin distancia recorrida registrada (km = 0); no se computan en rendimiento L/100 km.`;
    } else {
      alertaBox.classList.add("hidden");
    }
  }

  let compAnterior = null;
  const badgePeriodo = document.getElementById("kpiCombVarPeriodo");
  if (fMes !== "TODOS") {
    const idxMes = ORDEN_MESES_COMB.indexOf(fMes);
    if (idxMes > 0) {
      const mesAnt = ORDEN_MESES_COMB[idxMes - 1];
      const listaAnt = todosCalculados
        .filter(({ m }) =>
          (fAnio === "TODOS" || m.anio === fAnio) &&
          m.mes === mesAnt &&
          (fTipo === "TODOS" || m.tipoFlota === fTipo) &&
          (fMov === "TODOS" || m.movNum === fMov)
        )
        .map(x => x.m);
      if (listaAnt.length > 0) {
        compAnterior = resumirMetricasConjunto(listaAnt);
        if (badgePeriodo) badgePeriodo.textContent = `vs. ${mesAnt} (${fAnio === "TODOS" ? "Todos" : fAnio})`;
      }
    }
    if (!compAnterior && badgePeriodo) {
      badgePeriodo.textContent = `${fMes} (${fAnio === "TODOS" ? "Todos los años" : fAnio})`;
    }
  } else if (badgePeriodo) {
    badgePeriodo.textContent = fAnio === "TODOS" ? "Histórico completo" : `Año ${fAnio}`;
  }

  document.getElementById("kpiCombGasto").textContent = "Gs. " + formatearEnteroPY(res.gasto);
  document.getElementById("kpiCombPrecioProm").textContent = `Precio prom: Gs. ${formatearEnteroPY(res.precioProm)}/L`;
  document.getElementById("kpiCombGastoVar").innerHTML = compAnterior ? formatearVariacionPct(res.gasto, compAnterior.gasto, true) : "";

  document.getElementById("kpiCombLitros").textContent = formatearNumeroPY(res.litros, 1) + " L";
  const signL = res.litrosDesv > 0 ? "+" : "";
  document.getElementById("kpiCombLitrosDesvio").textContent = `Desvío: ${signL}${formatearNumeroPY(res.litrosDesv, 1)} L`;
  document.getElementById("kpiCombLitrosDesvio").className = `text-[11px] font-bold mt-1 ${res.litrosDesv > 0 ? "text-red-600" : (res.litrosDesv < 0 ? "text-emerald-700" : "text-slate-600")}`;
  document.getElementById("kpiCombLitrosVar").innerHTML = compAnterior ? formatearVariacionPct(res.litros, compAnterior.litros, true) : "";

  document.getElementById("kpiCombKm").textContent = formatearEnteroPY(res.km) + " km";
  document.getElementById("kpiCombCostoKm").textContent = `Costo: Gs. ${formatearEnteroPY(res.costoKm)} / km`;
  document.getElementById("kpiCombKmVar").innerHTML = compAnterior ? formatearVariacionPct(res.km, compAnterior.km, false) : "";

  document.getElementById("kpiCombSobrecosto").textContent = "+Gs. " + formatearEnteroPY(res.sobrecostoGs);
  document.getElementById("kpiCombAhorroSub").textContent = `Ahorro compensado: -Gs. ${formatearEnteroPY(res.ahorroGs)}`;

  const elImp = document.getElementById("kpiCombImpacto");
  const signImp = res.impactoNetoGs > 0 ? "+" : (res.impactoNetoGs < 0 ? "-" : "");
  elImp.textContent = `${signImp}Gs. ${formatearEnteroPY(Math.abs(res.impactoNetoGs))}`;
  elImp.className = `text-xl font-extrabold mt-1 ${res.impactoNetoGs > 0 ? "text-red-600" : (res.impactoNetoGs < 0 ? "text-emerald-700" : "text-slate-800")}`;
  document.getElementById("kpiCombCumplimientoTxt").textContent = `Cumplimiento: ${res.cumplimientoPct.toFixed(1)}% (${res.enRango}/${res.evaluables})`;
  document.getElementById("kpiCombImpactoVar").innerHTML = compAnterior ? formatearVariacionPct(Math.abs(res.impactoNetoGs), Math.abs(compAnterior.impactoNetoGs), true) : "";

  document.getElementById("kpiCombFlotaTotal").textContent = res.unidadesUnicas;
  document.getElementById("kpiCombFlotaOk").textContent = res.enRango;
  document.getElementById("kpiCombFlotaExc").textContent = res.excedidos;
  document.getElementById("kpiCombFlotaGrua").textContent = res.gruas;

  renderGaugeCumplimientoComb(res.cumplimientoPct);
  renderDonutParticipacionComb(listaM, res.litros);
  renderGraficoMensualComboComb(todosCalculados, fAnio, fTipo, fMov);
  renderRankingsCombustible(listaM);
}

function renderGaugeCumplimientoComb(pct) {
  const cont = document.getElementById("combGaugeChart");
  if (!cont) return;
  const clamped = Math.max(0, Math.min(100, Number(pct || 0)));
  const color = clamped >= 75 ? "#16a34a" : (clamped >= 50 ? "#d97706" : "#dc2626");

  const r = 46;
  const cx = 60, cy = 58;
  const rad = ((180 - (clamped / 100) * 180) * Math.PI) / 180;
  const xEnd = cx + r * Math.cos(rad);
  const yEnd = cy - r * Math.sin(rad);
  const largeArc = clamped > 100 ? 1 : 0;

  cont.innerHTML = `
    <svg width="120" height="72" viewBox="0 0 120 72" class="overflow-visible">
      <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#e2e8f0" stroke-width="11" stroke-linecap="round" />
      ${clamped > 0 ? `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} 1 ${xEnd.toFixed(2)} ${yEnd.toFixed(2)}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />` : ""}
      <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${clamped.toFixed(1)}%</text>
      <text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">EN RANGO</text>
    </svg>
  `;
}

function renderDonutParticipacionComb(listaM, totalLitros) {
  const cont = document.getElementById("combDonutChart");
  if (!cont) return;

  if (!listaM || listaM.length === 0 || totalLitros <= 0) {
    cont.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center w-full">Sin datos de consumo para mostrar.</p>`;
    return;
  }

  const porTipo = { CAMION: 0, CAMIONETA: 0, GRUA: 0 };
  listaM.forEach(m => {
    porTipo[m.tipoFlota] = (porTipo[m.tipoFlota] || 0) + m.litros;
  });

  const segmentos = [
    { key: "CAMION", label: "Camiones", litros: porTipo.CAMION, color: "#04218a" },
    { key: "CAMIONETA", label: "Camionetas", litros: porTipo.CAMIONETA, color: "#0284c7" },
    { key: "GRUA", label: "Grúas", litros: porTipo.GRUA, color: "#f59e0b" }
  ].filter(s => s.litros > 0);

  const r = 34, cx = 44, cy = 44, circ = 2 * Math.PI * r;
  let offset = 0;

  const circulosSvg = segmentos.map(s => {
    const frac = s.litros / totalLitros;
    const dash = frac * circ;
    const circle = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${s.color}" stroke-width="13" stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />`;
    offset += dash;
    return circle;
  }).join("");

  const leyendaHtml = segmentos.map(s => {
    const pct = ((s.litros / totalLitros) * 100).toFixed(1);
    return `
      <div class="flex items-center justify-between text-xs gap-2">
        <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700 truncate">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${s.color}"></span>
          ${s.label}
        </span>
        <span class="font-mono font-bold text-slate-900 shrink-0">${pct}% <span class="text-[10px] text-slate-500 font-normal">(${formatearEnteroPY(s.litros)} L)</span></span>
      </div>`;
  }).join("");

  cont.innerHTML = `
    <svg width="88" height="88" viewBox="0 0 88 88" class="shrink-0">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="#e2e8f0" stroke-width="13" />
      ${circulosSvg}
      <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${formatearEnteroPY(totalLitros)}L</text>
    </svg>
    <div class="flex-1 space-y-1.5 min-w-0">${leyendaHtml}</div>
  `;
}

function renderGraficoMensualComboComb(todosCalculados, fAnio, fTipo, fMov) {
  const cont = document.getElementById("combMonthlyComboChart");
  if (!cont) return;

  const sub = document.getElementById("subtituloEvolucionComb");
  if (sub) {
    const scopeTxt = fMov !== "TODOS" ? `Móvil ${fMov}` : (fTipo !== "TODOS" ? fTipo : "Toda la flota");
    sub.textContent = `${scopeTxt} • Rendimiento ponderado (L/100 km) y volumen cargado (Litros) por mes`;
  }

  const mesesActivos = ORDEN_MESES_COMB.map(mesNombre => {
    const items = todosCalculados
      .filter(({ m }) =>
        m.mes === mesNombre &&
        (fAnio === "TODOS" || m.anio === fAnio) &&
        (fTipo === "TODOS" || m.tipoFlota === fTipo) &&
        (fMov === "TODOS" || m.movNum === fMov)
      )
      .map(x => x.m);

    const litros = items.reduce((acc, m) => acc + m.litros, 0);
    const km = items.reduce((acc, m) => acc + m.km, 0);
    const valid = items.filter(m=>!m.esGruaSinKm);
    const validKm = valid.reduce((a,m)=>a+m.km,0);
    const rend = validKm > 0 ? valid.reduce((a,m)=>a+m.litros,0)/validKm*100 : 0;
    return { mes: mesNombre.slice(0, 3), mesFull: mesNombre, litros, km, rend };
  }).filter(d => d.litros > 0 || d.km > 0);

  if (mesesActivos.length === 0) {
    cont.innerHTML = `<div class="py-12 text-center text-xs text-slate-400">No hay serie mensual disponible para el filtro seleccionado.</div>`;
    return;
  }

  const maxLitros = Math.max(...mesesActivos.map(d => d.litros), 1);
  const maxRend = Math.max(...mesesActivos.map(d => d.rend), 10);

  const w = Math.max(540, mesesActivos.length * 76 + 90);
  const h = 230;
  const padL = 46, padR = 46, topRend = 18, hRend = 86, gapMedio = 22, topLit = topRend + hRend + gapMedio, hLit = 74;
  const plotW = w - padL - padR;
  const stepX = plotW / mesesActivos.length;

  const barrasHtml = mesesActivos.map((d, idx) => {
    const cx = padL + stepX * idx + stepX / 2;
    const barW = Math.min(34, Math.max(16, stepX * 0.45));
    const barH = (d.litros / maxLitros) * hLit;
    const yBar = topLit + hLit - barH;
    const lblLit = d.litros >= 1000 ? `${(d.litros / 1000).toFixed(1)}k` : `${Math.round(d.litros)}`;

    return `
      <rect x="${(cx - barW / 2).toFixed(1)}" y="${yBar.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, barH).toFixed(1)}" rx="3" fill="#f59e0b" opacity="0.88" />
      <text x="${cx.toFixed(1)}" y="${Math.max(topLit + 9, yBar - 3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">${lblLit}</text>
      <text x="${cx.toFixed(1)}" y="${(topLit + hLit + 15).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">${d.mes}</text>
    `;
  }).join("");

  const puntos = mesesActivos.map((d, idx) => {
    const cx = padL + stepX * idx + stepX / 2;
    const cy = d.rend > 0
      ? topRend + hRend - (Math.min(d.rend, maxRend * 1.1) / (maxRend * 1.1)) * hRend
      : topRend + hRend;
    return { ...d, cx, cy };
  });

  const polylinePts = puntos.filter(p => p.rend > 0).map(p => `${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(" ");
  const puntosHtml = puntos.map(p => {
    if (p.rend <= 0) return "";
    return `
      <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="4" fill="#0275d8" stroke="#ffffff" stroke-width="1.5" />
      <text x="${p.cx.toFixed(1)}" y="${Math.max(topRend + 8, p.cy - 6).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#04218a">${p.rend.toFixed(1)}</text>
    `;
  }).join("");

  cont.innerHTML = `
    <div class="w-full overflow-x-auto">
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" class="h-auto block" style="min-width:${w}px">
        <line x1="${padL}" y1="${topRend + hRend}" x2="${w - padR}" y2="${topRend + hRend}" stroke="#cbd5e1" stroke-dasharray="3 3" />
        <text x="${padL - 6}" y="${topRend + 8}" text-anchor="end" font-size="9" font-weight="700" fill="#0275d8">${maxRend.toFixed(0)}</text>
        <text x="${padL - 6}" y="${topRend + hRend}" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">0</text>
        ${polylinePts ? `<polyline fill="none" stroke="#0275d8" stroke-width="2.5" points="${polylinePts}" />` : ""}
        ${puntosHtml}

        <line x1="${padL}" y1="${topLit + hLit}" x2="${w - padR}" y2="${topLit + hLit}" stroke="#94a3b8" />
        <text x="${padL - 6}" y="${topLit + 8}" text-anchor="end" font-size="9" font-weight="700" fill="#b45309">${maxLitros >= 1000 ? (maxLitros / 1000).toFixed(1) + "k" : Math.round(maxLitros)}</text>
        <text x="${padL - 6}" y="${topLit + hLit}" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">0</text>
        ${barrasHtml}
      </svg>
    </div>
  `;
}

function renderRankingsCombustible(listaM) {
  const contPeor = document.getElementById("rankingCombPeor");
  const contMejor = document.getElementById("rankingCombMejor");
  if (!contPeor || !contMejor) return;

  const mapa = new Map();
  listaM.forEach(m => {
    if (m.esGruaSinKm) return;
    if (!mapa.has(m.movNum)) {
      mapa.set(m.movNum, {
        movNum: m.movNum,
        desc: m.desc,
        km: 0,
        litros: 0,
        permitido: m.permitido,
        impactoGs: 0,
        litrosDesvio: 0
      });
    }
    const acc = mapa.get(m.movNum);
    acc.km += m.km;
    acc.litros += m.litros;
    acc.impactoGs += m.impactoGs;
    acc.litrosDesvio += m.litrosDesvio;
  });

  const consolidados = Array.from(mapa.values()).map(item => ({
    ...item,
    rendProm: item.km > 0 ? (item.litros / item.km) * 100 : 0
  }));

  const maxImpactoPos = Math.max(...consolidados.filter(x => x.impactoGs > 0).map(x => x.impactoGs), 1);
  const topPeores = consolidados
    .filter(x => x.impactoGs > 0)
    .sort((a, b) => b.impactoGs - a.impactoGs)
    .slice(0, 5);

  if (topPeores.length === 0) {
    contPeor.innerHTML = `<p class="text-xs text-slate-500 py-4 text-center">Sin excesos de combustible registrados en este filtro.</p>`;
  } else {
    contPeor.innerHTML = topPeores.map((it, idx) => {
      const anchoPct = Math.max(12, Math.min(100, (it.impactoGs / maxImpactoPos) * 100));
      return `
        <div class="comb-rank-card bg-white rounded-lg p-2.5 border border-red-200/80 shadow-2xs space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="truncate">
              <span class="font-extrabold text-red-700 mr-1">#${idx + 1}</span>
              <span class="font-extrabold text-[#04218a]">Móvil ${it.movNum}</span>
              <span class="text-slate-600 text-[11px] ml-1">${it.desc}</span>
            </div>
            <span class="font-mono font-extrabold text-red-600 shrink-0">+Gs. ${formatearEnteroPY(it.impactoGs)}</span>
          </div>
          <div class="w-full bg-red-100 h-1.5 rounded-full overflow-hidden">
            <div class="bg-red-600 h-full rounded-full" style="width:${anchoPct.toFixed(1)}%"></div>
          </div>
          <div class="flex justify-between text-[10px] text-slate-500 font-medium">
            <span>Real: <b>${it.rendProm.toFixed(1)}</b> vs Perm: <b>${it.permitido.toFixed(1)}</b> L/100</span>
            <span>Exceso: <b>+${formatearNumeroPY(it.litrosDesvio, 1)} L</b></span>
          </div>
        </div>`;
    }).join("");
  }

  const maxAhorroPos = Math.max(...consolidados.filter(x => x.impactoGs < 0).map(x => Math.abs(x.impactoGs)), 1);
  const topMejores = consolidados
    .filter(x => x.impactoGs < 0)
    .sort((a, b) => a.impactoGs - b.impactoGs)
    .slice(0, 5);

  if (topMejores.length === 0) {
    contMejor.innerHTML = `<p class="text-xs text-slate-500 py-4 text-center">Sin ahorros sobre límite registrados en este filtro.</p>`;
  } else {
    contMejor.innerHTML = topMejores.map((it, idx) => {
      const ahorroAbs = Math.abs(it.impactoGs);
      const anchoPct = Math.max(12, Math.min(100, (ahorroAbs / maxAhorroPos) * 100));
      return `
        <div class="comb-rank-card bg-white rounded-lg p-2.5 border border-emerald-200/80 shadow-2xs space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-xs">
            <div class="truncate">
              <span class="font-extrabold text-emerald-700 mr-1">#${idx + 1}</span>
              <span class="font-extrabold text-[#04218a]">Móvil ${it.movNum}</span>
              <span class="text-slate-600 text-[11px] ml-1">${it.desc}</span>
            </div>
            <span class="font-mono font-extrabold text-emerald-700 shrink-0">-Gs. ${formatearEnteroPY(ahorroAbs)}</span>
          </div>
          <div class="w-full bg-emerald-100 h-1.5 rounded-full overflow-hidden">
            <div class="bg-emerald-600 h-full rounded-full" style="width:${anchoPct.toFixed(1)}%"></div>
          </div>
          <div class="flex justify-between text-[10px] text-slate-500 font-medium">
            <span>Real: <b>${it.rendProm.toFixed(1)}</b> vs Perm: <b>${it.permitido.toFixed(1)}</b> L/100</span>
            <span>Ahorro: <b>${formatearNumeroPY(Math.abs(it.litrosDesvio), 1)} L</b></span>
          </div>
        </div>`;
    }).join("");
  }
}

function renderTablaCombustibleResumen() {
  const tbody = document.getElementById("tablaCombustibleResumen");
  if (!tbody) return;

  const filasFiltradas = obtenerFilasCombustibleFiltradasYOrdenadas();
  const grupos = new Map();

  filasFiltradas.forEach(({ m }) => {
    const clave = normalizarClaveMovil(m.movNum);
    if (!grupos.has(clave)) {
      grupos.set(clave, {
        movNum: m.movNum,
        desc: m.desc,
        esGruaSinKm: m.esGruaSinKm,
        mesesSet: new Set(),
        km: 0,
        litros: 0,
        permitido: m.permitido,
        litrosDesvio: 0,
        mesesExc: 0,
        importe: 0,
        sobrecosto: 0,
        ahorro: 0,
        impacto: 0
      });
    }
    const g = grupos.get(clave);
    if (m.mes) g.mesesSet.add(m.mes);
    g.km += m.km;
    g.litros += m.litros;
    g.litrosDesvio += m.litrosDesvio;
    if (m.estado === "EXCEDIDO") g.mesesExc++;
    g.importe += m.importe;
    g.impacto += m.impactoGs;
    if (m.impactoGs > 0) g.sobrecosto += m.impactoGs;
    else if (m.impactoGs < 0) g.ahorro += Math.abs(m.impactoGs);
  });

  const lista = Array.from(grupos.values()).sort((a, b) =>
    compararClavesFlota(normalizarClaveMovil(a.movNum), normalizarClaveMovil(b.movNum))
  );

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="13" class="py-8 text-center text-slate-500">Sin datos para resumir.</td></tr>`;
    return;
  }

  let totKm = 0, totLitros = 0, totBalL = 0, totExc = 0, totImp = 0, totSob = 0, totAho = 0, totNeto = 0;

  const filasHtml = lista.map(g => {
    totKm += g.km;
    totLitros += g.litros;
    totBalL += g.litrosDesvio;
    totExc += g.mesesExc;
    totImp += g.importe;
    totSob += g.sobrecosto;
    totAho += g.ahorro;
    totNeto += g.impacto;

    const rendProm = (!g.esGruaSinKm && g.km > 0) ? (g.litros / g.km) * 100 : 0;
    const clsBal = g.litrosDesvio > 0 ? "text-red-600 font-bold" : (g.litrosDesvio < 0 ? "text-emerald-700 font-bold" : "text-slate-600");
    const clsNeto = g.impacto > 0 ? "text-red-600 font-bold" : (g.impacto < 0 ? "text-emerald-700 font-bold" : "text-slate-700");

    return `
      <tr class="hover:bg-blue-50/40">
        <td class="py-2 px-2.5 text-center font-extrabold text-[#04218a] border-r border-slate-100">${g.movNum}</td>
        <td class="py-2 px-2.5 font-medium text-slate-800 border-r border-slate-100">${g.desc}</td>
        <td class="py-2 px-2 text-center font-semibold border-r border-slate-100">${g.mesesSet.size}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${formatearEnteroPY(g.km)}</td>
        <td class="py-2 px-2.5 text-right font-mono font-semibold border-r border-slate-100">${formatearNumeroPY(g.litros, 2)}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100">${rendProm > 0 ? formatearNumeroPY(rendProm, 2) : '<span class="text-slate-400">N/A</span>'}</td>
        <td class="py-2 px-2.5 text-right font-mono text-slate-600 border-r border-slate-100">${g.permitido > 0 ? formatearNumeroPY(g.permitido, 1) : '0'}</td>
        <td class="py-2 px-2.5 text-right font-mono border-r border-slate-100 ${clsBal}">${(g.litrosDesvio > 0 ? "+" : "") + formatearNumeroPY(g.litrosDesvio, 2)}</td>
        <td class="py-2 px-2 text-center font-bold border-r border-slate-100 ${g.mesesExc > 0 ? 'text-red-600' : 'text-slate-500'}">${g.mesesExc}</td>
        <td class="py-2 px-2.5 text-right font-mono font-bold text-slate-800 border-r border-slate-100">${formatearEnteroPY(g.importe)}</td>
        <td class="py-2 px-2.5 text-right font-mono text-red-600 font-semibold border-r border-slate-100">${g.sobrecosto > 0 ? "+" + formatearEnteroPY(g.sobrecosto) : "0"}</td>
        <td class="py-2 px-2.5 text-right font-mono text-emerald-700 font-semibold border-r border-slate-100">${g.ahorro > 0 ? "-" + formatearEnteroPY(g.ahorro) : "0"}</td>
        <td class="py-2 px-2.5 text-right font-mono ${clsNeto}">${(g.impacto > 0 ? "+" : "") + formatearEnteroPY(g.impacto)}</td>
      </tr>`;
  }).join("");

  const rendPonderadoTotal = totKm > 0 ? (totLitros / totKm) * 100 : 0;

  const filaTotales = `
    <tr class="bg-amber-100/90 border-t-2 border-[#04218a] font-extrabold text-slate-900 text-xs">
      <td colspan="3" class="py-2.5 px-3 text-right uppercase tracking-wide text-[#04218a] border-r border-amber-300">
        TOTAL ACUMULADO (${lista.length} MÓVILES):
      </td>
      <td class="py-2.5 px-2.5 text-right font-mono border-r border-amber-300">${formatearEnteroPY(totKm)}</td>
      <td class="py-2.5 px-2.5 text-right font-mono border-r border-amber-300">${formatearNumeroPY(totLitros, 2)}</td>
      <td class="py-2.5 px-2.5 text-right font-mono text-[#04218a] border-r border-amber-300">${rendPonderadoTotal > 0 ? formatearNumeroPY(rendPonderadoTotal, 2) : '-'}</td>
      <td class="py-2.5 px-2.5 text-center text-slate-500 border-r border-amber-300">-</td>
      <td class="py-2.5 px-2.5 text-right font-mono border-r border-amber-300 ${totBalL > 0 ? 'text-red-700' : (totBalL < 0 ? 'text-emerald-700' : '')}">${(totBalL > 0 ? "+" : "") + formatearNumeroPY(totBalL, 2)}</td>
      <td class="py-2.5 px-2 text-center font-bold border-r border-amber-300">${totExc}</td>
      <td class="py-2.5 px-2.5 text-right font-mono border-r border-amber-300">${formatearEnteroPY(totImp)}</td>
      <td class="py-2.5 px-2.5 text-right font-mono text-red-700 border-r border-amber-300">+${formatearEnteroPY(totSob)}</td>
      <td class="py-2.5 px-2.5 text-right font-mono text-emerald-700 border-r border-amber-300">-${formatearEnteroPY(totAho)}</td>
      <td class="py-2.5 px-2.5 text-right font-mono ${totNeto > 0 ? 'text-red-700' : (totNeto < 0 ? 'text-emerald-700' : '')}">${(totNeto > 0 ? "+" : "") + formatearEnteroPY(totNeto)}</td>
    </tr>
  `;

  tbody.innerHTML = filasHtml + filaTotales;
}

window.filtrarBusquedaParametrosFlota = (texto) => {
  textoBusquedaParametrosFlota = String(texto || "").trim().toLowerCase();
  renderParametrosFlota();
};

function renderParametrosFlota() {
  const tbody = document.getElementById("tablaParametrosFlota");
  if (!tbody) return;
  if (!parametrosFlota || parametrosFlota.length === 0) {
    parametrosFlota = PARAMETROS_FLOTA_DEFECTO.map(p => ({ ...p }));
  }

  const ordenados = [...parametrosFlota]
    .sort((a, b) => compararClavesFlota(normalizarClaveMovil(a.movil), normalizarClaveMovil(b.movil)))
    .filter(p => {
      if (!textoBusquedaParametrosFlota) return true;
      return (
        String(p.movil || "").toLowerCase().includes(textoBusquedaParametrosFlota) ||
        String(p.desc || "").toLowerCase().includes(textoBusquedaParametrosFlota) ||
        String(p.tipo || "").toLowerCase().includes(textoBusquedaParametrosFlota)
      );
    });

  if (ordenados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-slate-500">No hay móviles que coincidan con la búsqueda.</td></tr>`;
    return;
  }

  tbody.innerHTML = ordenados.map(p => {
    const tipoActual = p.tipo || inferirTipoFlota(p.movil, p.desc, p.permitido);
    return `
      <tr class="hover:bg-blue-50/40">
        <td class="py-2 px-3 text-center font-extrabold text-[#04218a] border-r border-slate-100">${formatearMovilNumero(p.movil)}</td>
        <td class="py-2 px-3 border-r border-slate-100">
          <input type="text" value="${String(p.desc || "").replace(/"/g, "&quot;")}" onchange="actualizarParametroFlota('${p.movil}', 'desc', this.value)" class="w-full px-2 py-1 text-xs border border-slate-200 rounded bg-white">
        </td>
        <td class="py-2 px-2 text-center border-r border-slate-100">
          <select onchange="actualizarParametroFlota('${p.movil}', 'tipo', this.value)" class="px-2 py-1 text-xs font-semibold border border-slate-200 rounded bg-white">
            <option value="CAMION" ${tipoActual === "CAMION" ? "selected" : ""}>Camión</option>
            <option value="CAMIONETA" ${tipoActual === "CAMIONETA" ? "selected" : ""}>Camioneta</option>
            <option value="GRUA" ${tipoActual === "GRUA" ? "selected" : ""}>Grúa / Horómetro</option>
          </select>
        </td>
        <td class="py-2 px-3 text-center border-r border-slate-100">
          <input type="number" step="any" value="${p.permitido}" onchange="actualizarParametroFlota('${p.movil}', 'permitido', this.value)" class="w-24 px-2 py-1 text-xs font-bold text-right cream-input rounded">
        </td>
        <td class="no-print py-2 px-2 text-center">
          <button type="button" onclick="eliminarParametroFlota('${p.movil}')" class="text-red-500 hover:text-red-700 font-bold text-xs">✕</button>
        </td>
      </tr>`;
  }).join("");
}

window.actualizarParametroFlota = async (movil, campo, valor) => {
  const clave = normalizarClaveMovil(movil);
  const idx = parametrosFlota.findIndex(p => normalizarClaveMovil(p.movil) === clave);
  if (idx === -1) return;

  if (campo === "permitido") {
    parametrosFlota[idx].permitido = parsearNumeroFlexible(valor);
  } else {
    parametrosFlota[idx][campo] = String(valor).trim();
  }
  guardarParametrosLocal();

  try {
    await supabaseClient.from("combustible_parametros").upsert({
      movil: formatearMovilNumero(parametrosFlota[idx].movil),
      descripcion: parametrosFlota[idx].desc,
      permitido: parametrosFlota[idx].permitido,
      tipo: parametrosFlota[idx].tipo || inferirTipoFlota(parametrosFlota[idx].movil, parametrosFlota[idx].desc, parametrosFlota[idx].permitido)
    }, { onConflict: "movil" });
  } catch (e) {}

  renderCombustible();
};

window.agregarParametroFlota = async () => {
  const movRaw = document.getElementById("nuevoParamMovil").value.trim();
  const descRaw = document.getElementById("nuevoParamDesc").value.trim().toUpperCase();
  const permRaw = document.getElementById("nuevoParamPerm").value;

  if (!movRaw || !descRaw) {
    alert("Completa al menos el N° de Móvil y la Chapa / Descripción.");
    return;
  }

  const movNum = formatearMovilNumero(movRaw);
  const perm = parsearNumeroFlexible(permRaw);
  const tipo = inferirTipoFlota(movNum, descRaw, perm);
  const clave = normalizarClaveMovil(movNum);
  const idx = parametrosFlota.findIndex(p => normalizarClaveMovil(p.movil) === clave);

  const nuevoItem = { movil: movNum, desc: descRaw, permitido: perm, tipo };
  if (idx >= 0) parametrosFlota[idx] = nuevoItem;
  else parametrosFlota.push(nuevoItem);

  guardarParametrosLocal();
  try {
    await supabaseClient.from("combustible_parametros").upsert({
      movil: movNum,
      descripcion: descRaw,
      permitido: perm,
      tipo
    }, { onConflict: "movil" });
  } catch (e) {}

  document.getElementById("nuevoParamMovil").value = "";
  document.getElementById("nuevoParamDesc").value = "";
  document.getElementById("nuevoParamPerm").value = "";
  renderParametrosFlota();
};

window.eliminarParametroFlota = async (movil) => {
  if (!confirm(`¿Eliminar el Móvil ${movil} del catálogo de parámetros?`)) return;
  const clave = normalizarClaveMovil(movil);
  parametrosFlota = parametrosFlota.filter(p => normalizarClaveMovil(p.movil) !== clave);
  guardarParametrosLocal();
  try {
    await supabaseClient.from("combustible_parametros").delete().eq("movil", formatearMovilNumero(movil));
  } catch (e) {}
  renderParametrosFlota();
};

// =========================================================================
// IMPORTACIÓN INTELIGENTE Y CRUCE AUTOMÁTICO DE REPORTES DE COMBUSTIBLE
// =========================================================================
function asegurarModalVistaPreviaComb() {
  if (document.getElementById("modalVistaPreviaComb")) return;
  const div = document.createElement("div");
  div.id = "modalVistaPreviaComb";
  div.className = "fixed inset-0 bg-black/70 hidden items-center justify-center p-4 z-50";
  div.innerHTML = `
    <div class="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
      <div class="px-6 py-4 bg-[#04218a] text-white flex items-center justify-between">
        <div>
          <h3 class="text-lg font-bold">Vista Previa del Cruce de Combustible</h3>
          <p id="previewCombSubtitulo" class="text-xs text-blue-100 mt-0.5"></p>
        </div>
        <button type="button" onclick="cerrarVistaPreviaComb()" class="text-white/80 hover:text-white font-bold text-lg px-2">✕</button>
      </div>

      <div id="previewCombResumen" class="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-3 text-xs font-semibold"></div>

      <div class="p-4 overflow-auto flex-1">
        <table class="w-full text-left border-collapse text-xs">
          <thead class="sticky top-0 bg-slate-800 text-white">
            <tr>
              <th class="py-2 px-2 text-center">Móvil</th>
              <th class="py-2 px-2">Vehículo / Chapa</th>
              <th class="py-2 px-2 text-center">Año</th>
              <th class="py-2 px-2">Mes</th>
              <th class="py-2 px-2 text-right">Dist. (km)</th>
              <th class="py-2 px-2 text-right">Litros</th>
              <th class="py-2 px-2 text-right">Rend. Real</th>
              <th class="py-2 px-2 text-right">Permitido</th>
              <th class="py-2 px-2 text-center">Estado</th>
              <th class="py-2 px-2 text-right">Importe (Gs.)</th>
              <th class="py-2 px-2 text-right">Impacto (Gs.)</th>
              <th class="py-2 px-2">Observación Cruce</th>
            </tr>
          </thead>
          <tbody id="tablaPreviewComb" class="divide-y divide-slate-200 bg-white"></tbody>
        </table>
      </div>

      <div class="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex items-center justify-end gap-2.5">
        <button type="button" onclick="cerrarVistaPreviaComb()" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">Cancelar</button>
        <button type="button" id="btnGuardarPreviewComb" onclick="confirmarGuardadoCombustible()" class="px-5 py-2 text-xs font-bold bg-[#1e7e34] text-white rounded-md hover:bg-[#155724] shadow">✓ Confirmar y Guardar en Base de Datos</button>
      </div>
    </div>
  `;
  document.body.appendChild(div);
}

window.cerrarVistaPreviaComb = () => {
  datosCombPendientesImport = null;
  const modal = document.getElementById("modalVistaPreviaComb");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
};

window.abrirModalCombustible = () => {
  const inpDist = document.getElementById("inputArchivoCombDist");
  const inpRec = document.getElementById("inputArchivoComb");
  if (inpDist) inpDist.value = "";
  if (inpRec) inpRec.value = "";
  const modal = document.getElementById("modalImportarComb");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.cerrarModalCombustible = () => {
  const modal = document.getElementById("modalImportarComb");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

function leerFilasLimpiasDesdeLibro(wb) {
  const nombreHoja = wb.SheetNames[0];
  const hoja = wb.Sheets[nombreHoja];
  const matriz = XLSX.utils.sheet_to_json(hoja, { header: 1, defval: "" });
  if (!matriz || matriz.length === 0) return { headers: [], rows: [], metaTexto: "" };

  let metaTexto = "";
  for (let i = 0; i < Math.min(6, matriz.length); i++) {
    const linea = matriz[i].map(c => String(c || "").trim()).filter(Boolean).join(" ");
    if (/desde|hasta|periodo|período|distancia|recarga|combustible|surtidor/i.test(linea)) {
      metaTexto += " " + linea;
    }
  }

  let headerRowIdx = -1;
  let mejorPuntaje = 0;

  for (let r = 0; r < Math.min(20, matriz.length); r++) {
    const celdas = matriz[r].map(c => normalizarClaveTexto(c));
    let puntaje = 0;
    const tieneMovil = celdas.some(c => c === "movil" || c === "móvil" || c.includes("movil") || c.includes("vehiculo") || c.includes("unidad") || c.includes("interno"));
    const tieneId = celdas.some(c => c === "id" || c.includes("codigo") || c.includes("patente") || c.includes("chapa"));
    const tieneDist = celdas.some(c => c.includes("dist") || c.includes("km") || c.includes("kilometraje") || c.includes("recorrido"));
    const tieneLitros = celdas.some(c => c.includes("litro") || c.includes("vol") || c.includes("cant") || c.includes("lts"));
    const tieneImporte = celdas.some(c => c.includes("importe") || c.includes("monto") || c.includes("total") || c.includes("gs") || c.includes("precio") || c.includes("valor"));

    if (tieneMovil) puntaje += 3;
    if (tieneId) puntaje += 2;
    if (tieneDist) puntaje += 3;
    if (tieneLitros) puntaje += 3;
    if (tieneImporte) puntaje += 2;

    if (puntaje > mejorPuntaje) {
      mejorPuntaje = puntaje;
      headerRowIdx = r;
    }
  }

  if (headerRowIdx === -1) headerRowIdx = 0;

  const rawHeaders = matriz[headerRowIdx].map((h, idx) => {
    const limpio = String(h || "").trim();
    return limpio || `COL_${idx}`;
  });

  const rows = [];
  for (let r = headerRowIdx + 1; r < matriz.length; r++) {
    const filaArr = matriz[r];
    if (!filaArr || filaArr.every(c => String(c ?? "").trim() === "")) continue;
    const primerTexto = String(filaArr[0] ?? "").trim().toLowerCase();
    if (/^total|^subtotal|^resumen|^promedio|^página|^pagina/i.test(primerTexto)) continue;

    const obj = {};
    rawHeaders.forEach((h, idx) => {
      obj[h] = filaArr[idx] ?? "";
    });
    rows.push(obj);
  }

  return { headers: rawHeaders, rows, metaTexto };
}

async function leerArchivoExcelComoLibro(file) {
  const buffer = await file.arrayBuffer();
  try {
    return XLSX.read(buffer, { type: "array" });
  } catch (err) {
    const texto = new TextDecoder("utf-8", { fatal: false }).decode(buffer);
    return XLSX.read(texto, { type: "string" });
  }
}

function detectarMesDesdeTexto(texto, fallbackMes) {
  if (fallbackMes) {
    const mNorm = normalizarNombreMes(fallbackMes);
    if (ORDEN_MESES_COMB.includes(mNorm)) return mNorm;
  }
  if (!texto) return ORDEN_MESES_COMB[new Date().getMonth()];

  const s = normalizarClaveTexto(texto);
  for (const m of ORDEN_MESES_COMB) {
    if (s.includes(m.toLowerCase())) return m;
  }

  const matchFecha = s.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if (matchFecha) {
    const mesNum = parseInt(matchFecha[2], 10);
    if (mesNum >= 1 && mesNum <= 12) return ORDEN_MESES_COMB[mesNum - 1];
  }

  const matchIso = s.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (matchIso) {
    const mesNum = parseInt(matchIso[2], 10);
    if (mesNum >= 1 && mesNum <= 12) return ORDEN_MESES_COMB[mesNum - 1];
  }

  return ORDEN_MESES_COMB[new Date().getMonth()];
}

function detectarAnioDesdeTexto(texto, fallbackAnio) {
  if (fallbackAnio) {
    const m = String(fallbackAnio).match(/\b(20\d{2})\b/);
    if (m) return m[1];
  }
  if (texto) {
    const m = String(texto).match(/\b(20\d{2})\b/);
    if (m) return m[1];
  }
  return "2026";
}

function extraerCamposDistancia(fila) {
  const idRaw = obtenerColSeguro(fila, ["id", "codigo", "cod", "patente", "chapa"]) ?? "";
  const movilRaw = obtenerColSeguro(fila, ["movil", "n° movil", "nro movil", "num movil", "vehiculo", "unidad", "interno", "nombre"]) ?? "";
  const descRaw = obtenerColSeguro(fila, ["descripcion", "vehiculo / chapa", "detalle", "modelo", "observacion"]) ?? "";
  const kmRaw = obtenerColSeguro(fila, ["dist. en km", "distancia (km)", "distancia", "km", "kms", "kilometros", "kilometraje", "recorrido"]) ?? 0;
  const mesRaw = obtenerColSeguro(fila, ["mes", "periodo", "fecha", "fecha inicio", "desde"]) ?? "";
  const anioRaw = obtenerColSeguro(fila, ["ano", "anio", "gestion", "fecha", "periodo"]) ?? "";

  const textoMovil = String(movilRaw || "").trim();
  const textoId = String(idRaw || "").trim();
  const clave = normalizarClaveMovil(textoMovil || textoId);
  const movNum = formatearMovilNumero(textoMovil || textoId);

  return {
    clave,
    movNum,
    id: textoId,
    desc: String(descRaw || "").trim(),
    km: parsearNumeroFlexible(kmRaw),
    mes: detectarMesDesdeTexto(mesRaw, ""),
    anio: detectarAnioDesdeTexto(`${anioRaw} ${mesRaw}`, "")
  };
}

function extraerCamposRecarga(fila) {
  const idRaw = obtenerColSeguro(fila, ["id", "codigo", "cod", "patente", "chapa"]) ?? "";
  const movilRaw = obtenerColSeguro(fila, ["movil", "n° movil", "nro movil", "num movil", "vehiculo", "unidad", "interno", "nombre"]) ?? "";
  const descRaw = obtenerColSeguro(fila, ["descripcion", "vehiculo / chapa", "detalle", "modelo", "surtidor", "observacion"]) ?? "";
  const litrosRaw = obtenerColSeguro(fila, ["litros", "litros (l)", "lts", "volumen", "cantidad", "cant.", "combustible"]) ?? 0;
  const importeRaw = obtenerColSeguro(fila, ["importe total", "importe total (gs.)", "importe", "monto", "total", "total (gs.)", "valor", "gs."]) ?? 0;
  const precioRaw = obtenerColSeguro(fila, ["precio", "precio (gs./l)", "precio un.", "precio unitario", "p. unit", "valor litro"]) ?? 0;
  const kmRaw = obtenerColSeguro(fila, ["dist. en km", "distancia (km)", "distancia", "km", "kms", "kilometraje"]) ?? null;
  const mesRaw = obtenerColSeguro(fila, ["mes", "periodo", "fecha", "fecha carga", "fecha/hora"]) ?? "";
  const anioRaw = obtenerColSeguro(fila, ["ano", "anio", "gestion", "fecha", "periodo"]) ?? "";

  const textoMovil = String(movilRaw || "").trim();
  const textoId = String(idRaw || "").trim();
  const clave = normalizarClaveMovil(textoMovil || textoId);
  const movNum = formatearMovilNumero(textoMovil || textoId);

  const litros = parsearNumeroFlexible(litrosRaw);
  let importe = parsearNumeroFlexible(importeRaw);
  let precio = parsearNumeroFlexible(precioRaw);

  if (importe <= 0 && litros > 0 && precio > 0) {
    importe = litros * precio;
  } else if (precio <= 0 && litros > 0 && importe > 0) {
    precio = importe / litros;
  }

  return {
    clave,
    movNum,
    id: textoId,
    desc: String(descRaw || "").trim(),
    litros,
    importe,
    precio,
    km: kmRaw !== null && String(kmRaw).trim() !== "" ? parsearNumeroFlexible(kmRaw) : null,
    mes: detectarMesDesdeTexto(mesRaw, ""),
    anio: detectarAnioDesdeTexto(`${anioRaw} ${mesRaw}`, "")
  };
}

window.procesarArchivoCombustible = async () => {
  const fileDist = document.getElementById("inputArchivoCombDist")?.files?.[0];
  const fileRec = document.getElementById("inputArchivoComb")?.files?.[0];
  const modo = document.querySelector('input[name="modoComb"]:checked')?.value || "agregar";

  if (!fileDist || !fileRec) {
    alert("Debes seleccionar ambos archivos: 1) Distancias (rptFleetDistances) y 2) Recargas (rptFleetRefueling).");
    return;
  }
  if (modo === "reemplazar" && !esAdmin()) {
    alert("Solo el Administrador (Guillermo) puede reemplazar todo el historial de combustible.");
    return;
  }

  if (!parametrosFlota || parametrosFlota.length === 0) {
    await cargarParametrosFlota();
  }

  const btn = document.getElementById("btnConfirmarImportComb");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Procesando y cruzando...";
  }

  try {
    const [wbDist, wbRec] = await Promise.all([
      leerArchivoExcelComoLibro(fileDist),
      leerArchivoExcelComoLibro(fileRec)
    ]);

    const parsedDist = leerFilasLimpiasDesdeLibro(wbDist);
    const parsedRec = leerFilasLimpiasDesdeLibro(wbRec);

    const mesDetectado = detectarMesDesdeTexto(
      `${fileRec.name} ${fileDist.name} ${parsedRec.metaTexto} ${parsedDist.metaTexto}`,
      parsedRec.rows[0]?.mes || parsedDist.rows[0]?.mes || ""
    );

    const anioDetectado = detectarAnioDesdeTexto(
      `${fileRec.name} ${fileDist.name} ${parsedRec.metaTexto} ${parsedDist.metaTexto}`,
      parsedRec.rows[0]?.anio || parsedDist.rows[0]?.anio || ""
    );

    const mapaDistancias = new Map();
    parsedDist.rows.forEach(f => {
      const d = extraerCamposDistancia(f);
      if (!d.clave) return;
      const actual = mapaDistancias.get(d.clave) || { clave: d.clave, movNum: d.movNum, id: d.id, desc: d.desc, km: 0, mes: d.mes || mesDetectado, anio: d.anio || anioDetectado };
      actual.km += d.km;
      if (!actual.desc && d.desc) actual.desc = d.desc;
      if (!actual.id && d.id) actual.id = d.id;
      mapaDistancias.set(d.clave, actual);
    });

    const mapaRecargas = new Map();
    parsedRec.rows.forEach(f => {
      const r = extraerCamposRecarga(f);
      if (!r.clave) return;
      const actual = mapaRecargas.get(r.clave) || {
        clave: r.clave,
        movNum: r.movNum,
        id: r.id,
        desc: r.desc,
        litros: 0,
        importe: 0,
        precio: 0,
        km: r.km,
        mes: r.mes || mesDetectado,
        anio: r.anio || anioDetectado
      };
      actual.litros += r.litros;
      actual.importe += r.importe;
      if (r.precio > 0) actual.precio = r.precio;
      if (r.km !== null && r.km > 0) actual.km = (actual.km || 0) + r.km;
      if (!actual.desc && r.desc) actual.desc = r.desc;
      if (!actual.id && r.id) actual.id = r.id;
      mapaRecargas.set(r.clave, actual);
    });

    const todasLasClaves = Array.from(new Set([...mapaRecargas.keys(), ...mapaDistancias.keys()]))
      .sort(compararClavesFlota);

    const existentesSet = new Set(
      (modo === "agregar" ? (registrosCombustible || []) : []).map(r => {
        const mTmp = calcularMetricasCombustible(r);
        return `${normalizarClaveMovil(mTmp.movNum)}|${mTmp.anio}|${normalizarClaveTexto(mTmp.mes)}`;
      })
    );

    const registrosPreparados = [];
    const alertas = [];
    let duplicadosDetectados = 0;

    todasLasClaves.forEach(clave => {
      const rec = mapaRecargas.get(clave);
      const dist = mapaDistancias.get(clave);
      const movNum = rec?.movNum || dist?.movNum || formatearMovilNumero(clave);
      const param = obtenerParametroMovil(clave);
      const desc = param?.desc || rec?.desc || dist?.desc || `MÓVIL ${movNum}`;
      const tipoFlota = param?.tipo || inferirTipoFlota(movNum, desc, param?.permitido);

      const litros = rec ? rec.litros : 0;
      const importe = rec ? rec.importe : 0;
      const precio = (rec && rec.precio > 0) ? rec.precio : ((litros > 0 && importe > 0) ? (importe / litros) : 0);

      let km = 0;
      let obsCruce = "Cruce OK (Recarga + Distancia)";
      let kmDesdeRecarga = false;

      if (dist && dist.km > 0) {
        km = dist.km;
      } else if (rec && rec.km !== null && rec.km > 0) {
        km = rec.km;
        kmDesdeRecarga = true;
        obsCruce = "KM tomado de archivo de recarga";
      } else if (tipoFlota === "GRUA") {
        km = 0;
        obsCruce = "Grúa / Horómetro (sin km)";
      } else if (litros > 0) {
        km = 0;
        obsCruce = "⚠️ Sin distancia en rptFleetDistances";
        alertas.push(`Móvil ${movNum}: tiene ${formatearNumeroPY(litros, 1)} L cargados pero 0 km en distancias.`);
      } else {
        km = 0;
        obsCruce = "Solo distancia registrada (0 L)";
      }

      if (!param && litros > 0) {
        alertas.push(`Móvil ${movNum} (${desc}): no está en Parámetros de Flota, se usó 11.0 L/100 km por defecto.`);
      }

      const anioReg = rec?.anio || dist?.anio || anioDetectado;
      const mesReg = rec?.mes || dist?.mes || mesDetectado;
      const firmaPeriodo = `${normalizarClaveMovil(movNum)}|${anioReg}|${normalizarClaveTexto(mesReg)}`;

      if (modo === "agregar" && existentesSet.has(firmaPeriodo)) {
        duplicadosDetectados++;
        obsCruce += " • ⚠️ Ya existe registro en el período";
      }

      const registroDB = {
        movil: movNum,
        descripcion: desc,
        anio: anioReg,
        mes: mesReg,
        distancia_km: km,
        litros: Number(litros.toFixed(3)),
        permitido: param ? Number(param.permitido) : (tipoFlota === "GRUA" ? 0 : 11.0),
        precio: Math.round(precio),
        importe_gs: Math.round(importe),
        cargado_por: usuarioActual || "Sistema"
      };

      const mCalc = calcularMetricasCombustible(registroDB);
      registrosPreparados.push({
        db: registroDB,
        m: mCalc,
        obsCruce,
        kmDesdeRecarga
      });
    });

    if (duplicadosDetectados > 0) {
      alertas.unshift(`Se detectaron ${duplicadosDetectados} móvil(es) ya cargados en ${mesDetectado} ${anioDetectado}; si confirmas en modo Agregar se sumarán como nuevo registro.`);
    }

    if (registrosPreparados.length === 0) {
      alert("No se encontraron registros válidos para cruzar en los archivos seleccionados.");
      return;
    }

    datosCombPendientesImport = {
      modo,
      mesDetectado,
      anioDetectado,
      registros: registrosPreparados
    };

    cerrarModalCombustible();
    mostrarVistaPreviaCombustible(datosCombPendientesImport, alertas);
  } catch (err) {
    alert("Error al leer o cruzar los archivos: " + err.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Cruzar, Calcular y Previsualizar";
    }
  }
};

function mostrarVistaPreviaCombustible(datos, alertas) {
  asegurarModalVistaPreviaComb();
  const modal = document.getElementById("modalVistaPreviaComb");
  const sub = document.getElementById("previewCombSubtitulo");
  const resDiv = document.getElementById("previewCombResumen");
  const tbody = document.getElementById("tablaPreviewComb");

  const lista = datos.registros;
  const totLitros = lista.reduce((acc, x) => acc + x.db.litros, 0);
  const totKm = lista.reduce((acc, x) => acc + x.db.distancia_km, 0);
  const totImporte = lista.reduce((acc, x) => acc + x.db.importe_gs, 0);
  const totImpacto = lista.reduce((acc, x) => acc + x.m.impactoGs, 0);

  if (sub) {
    sub.textContent = `Período detectado: ${datos.mesDetectado} ${datos.anioDetectado} • Modo: ${datos.modo === "reemplazar" ? "REEMPLAZAR TODO" : "AGREGAR AL HISTORIAL"} • ${lista.length} móviles cruzados`;
  }

  if (resDiv) {
    resDiv.innerHTML = `
      <span class="px-3 py-1 rounded-full bg-blue-100 text-blue-900">Móviles: ${lista.length}</span>
      <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900">Distancia: ${formatearEnteroPY(totKm)} km</span>
      <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">Litros: ${formatearNumeroPY(totLitros, 2)} L</span>
      <span class="px-3 py-1 rounded-full bg-slate-200 text-slate-900">Importe: Gs. ${formatearEnteroPY(totImporte)}</span>
      <span class="px-3 py-1 rounded-full ${totImpacto > 0 ? "bg-red-100 text-red-800" : "bg-emerald-100 text-emerald-800"}">Impacto Desvío: ${totImpacto > 0 ? "+" : ""}Gs. ${formatearEnteroPY(totImpacto)}</span>
      ${alertas.length > 0 ? `<span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300" title="${alertas.join(" | ").replace(/"/g, "&quot;")}">⚠️ ${alertas.length} observación(es)</span>` : ""}
    `;
  }

  tbody.innerHTML = lista.map(({ db, m, obsCruce }) => {
    const badge = m.estado === "EXCEDIDO"
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800">EXCEDIDO</span>`
      : (m.estado === "AHORRO"
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">AHORRO</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">${m.estado}</span>`);

    return `
      <tr class="hover:bg-slate-50">
        <td class="py-1.5 px-2 text-center font-bold text-[#04218a]">${db.movil}</td>
        <td class="py-1.5 px-2 font-medium">${db.descripcion}</td>
        <td class="py-1.5 px-2 text-center text-slate-600">${db.anio}</td>
        <td class="py-1.5 px-2">${db.mes}</td>
        <td class="py-1.5 px-2 text-right font-mono">${formatearEnteroPY(db.distancia_km)}</td>
        <td class="py-1.5 px-2 text-right font-mono">${formatearNumeroPY(db.litros, 2)}</td>
        <td class="py-1.5 px-2 text-right font-mono">${m.esGruaSinKm ? "N/A" : formatearNumeroPY(m.rendReal, 2)}</td>
        <td class="py-1.5 px-2 text-right font-mono">${db.permitido > 0 ? formatearNumeroPY(db.permitido, 1) : "0"}</td>
        <td class="py-1.5 px-2 text-center">${badge}</td>
        <td class="py-1.5 px-2 text-right font-mono font-semibold">${formatearEnteroPY(db.importe_gs)}</td>
        <td class="py-1.5 px-2 text-right font-mono font-bold ${m.impactoGs > 0 ? "text-red-600" : (m.impactoGs < 0 ? "text-emerald-700" : "text-slate-700")}">${m.impactoGs > 0 ? "+" : ""}${formatearEnteroPY(m.impactoGs)}</td>
        <td class="py-1.5 px-2 text-[11px] text-slate-600">${obsCruce}</td>
      </tr>`;
  }).join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

window.confirmarGuardadoCombustible = async () => {
  if (!datosCombPendientesImport || !Array.isArray(datosCombPendientesImport.registros)) return;
  const btn = document.getElementById("btnGuardarPreviewComb");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Guardando en Supabase...";
  }

  try {
    const { modo, registros } = datosCombPendientesImport;
    const filasAInsertar = registros.map(r => r.db);

    if (modo === "reemplazar") {
      if (!esAdmin()) {
        alert("Solo el Administrador puede reemplazar todo el historial.");
        return;
      }
      const { error: delErr } = await supabaseClient.from("combustible").delete().not("id", "is", null);
      if (delErr) throw delErr;
    }

    const { error: insErr } = await supabaseClient.from("combustible").insert(filasAInsertar);
    if (insErr) throw insErr;

    cerrarVistaPreviaComb();
    await cargarDatosDesdeSupabase();
    alert(`Se importaron y guardaron ${filasAInsertar.length} registro(s) de combustible correctamente.`);
  } catch (err) {
    alert("Error al guardar en la base de datos: " + err.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "✓ Confirmar y Guardar en Base de Datos";
    }
  }
};

window.eliminarRegistroCombustible = async (id) => {
  if (!confirm("¿Eliminar este registro de combustible?")) return;
  const { error } = await supabaseClient.from("combustible").delete().eq("id", id);
  if (error) {
    alert("Error al eliminar: " + error.message);
    return;
  }
  await cargarDatosDesdeSupabase();
};

window.vaciarDatosCombustible = async () => {
  if (!esAdmin()) {
    alert("Solo el Administrador (Guillermo) puede vaciar todos los datos de combustible.");
    return;
  }
  if (!confirm("¿Estás seguro de que deseas vaciar TODOS los registros de combustible de la base de datos? Esta acción no se puede deshacer.")) {
    return;
  }
  const { error } = await supabaseClient.from("combustible").delete().not("id", "is", null);
  if (error) {
    alert("Error al vaciar datos de combustible: " + error.message);
    return;
  }
  filtrosExcelComb = {};
  ordenExcelComb = { col: null, dir: null };
  await cargarDatosDesdeSupabase();
  alert("Todos los datos de combustible han sido eliminados.");
};

window.exportarCombustibleExcel = () => {
  const filasVisibles = obtenerFilasCombustibleFiltradasYOrdenadas();
  const filasExport = filasVisibles.map(({ m }) => ({
    "Móvil N°": m.movNum,
    "Vehículo / Chapa": m.desc,
    "Año": m.anio,
    "Mes": m.mes,
    "Distancia (km)": m.km,
    "Litros (L)": Number(m.litros.toFixed(2)),
    "Rend. Real (L/100)": m.esGruaSinKm ? "N/A" : Number(m.rendReal.toFixed(2)),
    "Permitido (L/100)": m.permitido,
    "Desvío (L/100)": m.esGruaSinKm ? 0 : Number(m.desvio.toFixed(2)),
    "Litros Exc./Aho.": Number(m.litrosDesvio.toFixed(2)),
    "Estado": m.estado,
    "Precio (Gs./L)": Math.round(m.precio),
    "Importe Total (Gs.)": Math.round(m.importe),
    "Impacto Desvío (Gs.)": Math.round(m.impactoGs)
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(filasExport);
  XLSX.utils.book_append_sheet(wb, ws, "Combustible_Detalle");
  const selAnio = document.getElementById("filtroAnioComb")?.value || "TODOS";
  XLSX.writeFile(wb, `Control_Combustible_Flota_MV_${selAnio}_${new Date().toISOString().slice(0, 10)}.xlsx`);
};

window.addEventListener("DOMContentLoaded", () => {
  cargarParametrosFlota().then(() => {
    if (typeof renderCombustible === "function") renderCombustible();
  });
});

function mv4SetComb(values) {
  values.forEach((value, i) => { const el = document.getElementById("mv4-comb-" + i); if (el) el.textContent = value; });
}
