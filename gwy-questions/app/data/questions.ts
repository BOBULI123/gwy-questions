import { verifiedRealQuestions } from "@/app/data/verified-real-questions";
import { verifiedRealQuestionsBatch2 } from "@/app/data/verified-real-questions-batch-2";
import { verifiedRealQuestionsBatch3 } from "@/app/data/verified-real-questions-batch-3";
import { verifiedRealQuestionsBatch4 } from "@/app/data/verified-real-questions-batch-4";
import { verifiedRealQuestionsBatch5 } from "@/app/data/verified-real-questions-batch-5";

export const questions = [
  ...verifiedRealQuestionsBatch5,
  ...verifiedRealQuestionsBatch4,
  ...verifiedRealQuestionsBatch3,
  ...verifiedRealQuestionsBatch2,
  ...verifiedRealQuestions
];
