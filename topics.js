// Topics with an order of their own, most of them made from requests.
// TOPIC_ORDER: topic -> word numbers, the most urgent first. Being listed here makes a word part of the topic, words.js need not repeat it.
// FULFILLED: random code of a request -> its topics, "" if nothing came out of it. It never says who asked or what anyone wrote.
// RESULTS: the same code -> what the person is told: how many words were newly written, then the topics that are new. "48 nursing" or "12".
//   Older copies of the site don't know it, and without an entry the page only leaves out the counts.
window.TOPIC_ORDER = {
  numbers: "858 17 18 19 37 38 50 51 52 53 54 1479 1108 2383 2647 1394 2648 3082 2976 4055 915 3361 11975 11358 1274 18184 1881 18907 1483 18325 2772 18908 3715 18912 18909 3440 18910 3872 18913 18911 722 16462 17220 1727 8732 10263 2171 17357 17591 17451 17536 497 3830 18914 3172 15702 621 15540 391 15150 3389 145 294 570 917 1295 15404 15598 15545 15698 16025 17963 18901 18902 18903 18904 18905 18906 15788 469 297 5853 1070 136 340 1177 2027 2084 2425 4382 2651 456 1652 4087 3743 3602 3255 3349 8428 5174 15823 16161 3317 9653 11599 17528 1273 1051 2875 16044 17071 16843 17932 3122 15425",
};
window.FULFILLED = {
};
window.RESULTS = {
};
