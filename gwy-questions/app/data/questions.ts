import { verifiedRealQuestions } from "@/app/data/verified-real-questions";
import { verifiedRealQuestionsBatch2 } from "@/app/data/verified-real-questions-batch-2";
import { verifiedRealQuestionsBatch3 } from "@/app/data/verified-real-questions-batch-3";

export const questions = [
  ...verifiedRealQuestionsBatch3,
  ...verifiedRealQuestionsBatch2,
  ...verifiedRealQuestions
];
