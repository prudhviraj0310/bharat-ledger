import { PrismaClient } from "@prisma/client";
import { archiveDocuments } from "@/data/archive";
import { factCheckClaims } from "@/data/fact-checks";
import { indicatorSeries } from "@/data/indicators";
import { manifestoPromises } from "@/data/manifestos";
import { policies } from "@/data/policies";
import { sentimentTopics } from "@/data/sentiment";
import { sourceDirectory } from "@/data/sources";
import { timelineEvents } from "@/data/timeline";

const prisma = new PrismaClient();

function policyStatus(status: string) {
  return status.replaceAll(" ", "_") as "Active" | "Repealed" | "Partially_Implemented" | "Under_Review" | "Completed";
}

function claimLabel(label: string) {
  return label.replaceAll(" ", "_") as "Verified" | "Misleading" | "Disputed" | "Context_Missing" | "False";
}

async function main() {
  for (const source of sourceDirectory) {
    await prisma.source.upsert({
      where: { url: source.url },
      update: {
        title: source.title,
        publisher: source.publisher,
        tier: source.tier.replace("-", "_") as "official" | "audit" | "journalism" | "archive" | "public_discussion"
      },
      create: {
        title: source.title,
        url: source.url,
        publisher: source.publisher,
        tier: source.tier.replace("-", "_") as "official" | "audit" | "journalism" | "archive" | "public_discussion"
      }
    });
  }

  for (const event of timelineEvents) {
    const { sources, ...eventData } = event;
    await prisma.timelineEvent.upsert({
      where: { id: event.id },
      update: { ...eventData, sourceRefs: sources },
      create: { ...eventData, sourceRefs: sources }
    });
  }

  for (const policy of policies) {
    const { sources, ...policyData } = policy;
    await prisma.policy.upsert({
      where: { id: policy.id },
      update: {
        ...policyData,
        status: policyStatus(policy.status),
        sourceRefs: sources
      },
      create: {
        ...policyData,
        status: policyStatus(policy.status),
        sourceRefs: sources
      }
    });
  }

  for (const claim of factCheckClaims) {
    const { sources, ...claimData } = claim;
    await prisma.factCheck.upsert({
      where: { id: claim.id },
      update: {
        ...claimData,
        label: claimLabel(claim.label),
        sourceRefs: sources
      },
      create: {
        ...claimData,
        label: claimLabel(claim.label),
        sourceRefs: sources
      }
    });
  }

  for (const promise of manifestoPromises) {
    const { evidence, ...promiseData } = promise;
    await prisma.manifestoPromise.upsert({
      where: { id: promise.id },
      update: { ...promiseData, evidenceRefs: evidence },
      create: { ...promiseData, evidenceRefs: evidence }
    });
  }

  for (const document of archiveDocuments) {
    const { sources, ...documentData } = document;
    await prisma.archiveDocument.upsert({
      where: { id: document.id },
      update: { ...documentData, sourceRefs: sources },
      create: { ...documentData, sourceRefs: sources }
    });
  }

  for (const topic of sentimentTopics) {
    const { discussionLinks, ...topicData } = topic;
    await prisma.sentimentTopic.upsert({
      where: { id: topic.id },
      update: { ...topicData, discussionRefs: discussionLinks },
      create: { ...topicData, discussionRefs: discussionLinks }
    });
  }

  for (const point of indicatorSeries) {
    for (const [metric, value] of Object.entries(point)) {
      if (metric === "year") continue;
      await prisma.indicatorSeries.create({
        data: {
          year: point.year,
          metric,
          value: Number(value),
          unit: metric.includes("petrol") || metric.includes("lpg") ? "INR" : "percent",
          region: metric.includes("Nepal") ? "Nepal" : "India"
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
