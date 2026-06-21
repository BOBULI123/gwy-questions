import { verifiedRealQuestions } from "@/app/data/verified-real-questions";
import { verifiedRealQuestionsBatch2 } from "@/app/data/verified-real-questions-batch-2";
import { verifiedRealQuestionsBatch3 } from "@/app/data/verified-real-questions-batch-3";
import { verifiedRealQuestionsBatch4 } from "@/app/data/verified-real-questions-batch-4";

export const questions = [
  ...verifiedRealQuestionsBatch4,
  ...verifiedRealQuestionsBatch3,
  ...verifiedRealQuestionsBatch2,
  ...verifiedRealQuestions
];
