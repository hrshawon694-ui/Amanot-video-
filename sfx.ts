import {A} from './data/timeline';
// [file, start time (sec), volume]  — kept low (≤0.22) so the voice-over is never covered
export const SFX: [string, number, number][] = [
  ['pop', 0.3, 0.18], ['pop', 4.4, 0.16], ['whoosh', A.s1_market, 0.14], ['ding', A.s1_station + 0.2, 0.14], ['stamp', A.s1_weeks, 0.2],
  ['hit', A.s1_fall, 0.2], ['whoosh', A.s1_bus, 0.14], ['stamp', A.s1_hand, 0.18], ['pop', A.s1_words, 0.14],
  ['stamp', A.s2_60 - 0.2, 0.2], ['rustle', A.s2_env + 0.4, 0.14], ['coin', A.s2_32, 0.16], ['ding', A.s2_paid, 0.12], ['whoosh', A.s2_rem, 0.12], ['hit', A.s2_fri, 0.14],
  ['rustle', A.s2_book, 0.14], ['pop', A.s2_nine, 0.16], ['stamp', A.s2_range, 0.16], ['rustle', A.s2_smudge, 0.12], ['pop', A.s2_calc, 0.14], ['ding', A.s2_sum, 0.14], ['heartbeat', A.s2_pencil + 0.5, 0.2],
  ['pop', A.s3_baba, 0.14], ['pop', A.s3_nod, 0.14], ['pop', A.s3_eyes + 0.6, 0.12],
  ['stamp', A.s4_95, 0.18], ['pop', A.s4_majid, 0.14], ['stamp', A.s4_latif_q, 0.18], ['pop', A.s4_jabbar, 0.14], ['pop', A.s4_conf, 0.14], ['whoosh', A.s4_walk + 1, 0.12],
  ['whoosh', A.s5, 0.12], ['pop', A.s5_rumor + 0.2, 0.14], ['whoosh', A.s5_crowd, 0.14], ['stamp', A.s5_nine, 0.18], ['pop', A.s5_latif, 0.14], ['hit', A.s5_box, 0.16],
  ['rustle', A.s5_env, 0.12], ['ding', A.s5_match + 3.2, 0.14], ['sizzle', A.s5_rub, 0.12], ['reveal', A.s5_word - 1.0, 0.16], ['hit', A.s5_word, 0.22], ['heartbeat', A.s5_still, 0.2],
  ['pop', A.s6_come, 0.12], ['whoosh', A.s6_shutter, 0.14], ['whoosh', A.s6_decide, 0.12], ['pop', A.s6_line, 0.14], ['pop', A.s6_jline + 0.3, 0.12], ['pop', A.s6_mq, 0.14],
  ['ding', A.s6_sign + 0.8, 0.12], ['stamp', A.s6_sign + 5.2, 0.18],
  ['whoosh', A.s7, 0.12], ['coin', A.s7_14, 0.2], ['stamp', A.s7_wed, 0.18], ['coin', A.s7_wed + 5, 0.18], ['stamp', A.s7_hosp + 0.2, 0.16], ['rustle', A.s7_hosp + 3.5, 0.14],
  ['pop', A.s7_envs + 0.3, 0.12], ['pop', A.s7_envs + 2.0, 0.12], ['pop', A.s7_envs + 3.7, 0.12], ['pop', A.s7_envs + 5.4, 0.12], ['ding', A.s7_done + 2.6, 0.16],
  ['pop', A.s7_baba_q, 0.14], ['stamp', A.s7_lock + 0.8, 0.18], ['stamp', A.s7_first, 0.16], ['reveal', A.s7_quote + 3, 0.12], ['ding', A.s7_final, 0.16],
];
