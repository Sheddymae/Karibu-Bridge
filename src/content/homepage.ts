import {
  ExternalLink,
  HeartHandshake,
  ReceiptText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Commitment = {
  id: string;
  text: string;
  icon: LucideIcon;
  /** Set to false to hide a commitment without changing the layout. */
  enabled: boolean;
};

/**
 * Homepage commitments. Plain promises only. No numbers, ratings or claims
 * the founder cannot keep. Edit this list to change or switch off an item.
 */
export const commitments: Commitment[] = [
  {
    id: "hosts-checked",
    text: "Hosts are checked before they are listed",
    icon: ShieldCheck,
    enabled: true,
  },
  {
    id: "fees-shown",
    text: "Fees are shown before you pay",
    icon: ReceiptText,
    enabled: true,
  },
  {
    id: "child-protection",
    text: "Child protection rules apply to every children's placement",
    icon: HeartHandshake,
    enabled: true,
  },
  {
    id: "official-links",
    text: "Links to official government sites, not copies",
    icon: ExternalLink,
    enabled: true,
  },
];

export const activeCommitments = commitments.filter((item) => item.enabled);
