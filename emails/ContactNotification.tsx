import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { BUSINESS } from "@/content/site";

interface ContactNotificationProps {
  name: string;
  mobile: string;
  email: string;
  serviceLabel: string;
  message: string;
  submittedAt: string;
}

// React Email notification sent to the business owner mailbox when an enquiry passes validation;
// inline styles guarantee crisp rendering across Gmail, Outlook, and mobile mail apps.
export function ContactNotification({
  name,
  mobile,
  email,
  serviceLabel,
  message,
  submittedAt,
}: ContactNotificationProps) {
  return (
    <Html>
      <Head />
      <Preview>
        New CCTV enquiry from {name} ({serviceLabel})
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerStyle}>
            <Text style={brandTextStyle}>{BUSINESS.name}</Text>
            <Heading style={headingStyle}>New Website Enquiry</Heading>
          </Section>
          <Section style={contentStyle}>
            <Text style={labelStyle}>Name</Text>
            <Text style={valueStyle}>{name}</Text>

            <Text style={labelStyle}>Mobile</Text>
            <Text style={valueStyle}>{mobile}</Text>

            <Text style={labelStyle}>Email</Text>
            <Text style={valueStyle}>{email || "Not provided"}</Text>

            <Text style={labelStyle}>Service requested</Text>
            <Text style={valueStyle}>{serviceLabel}</Text>

            <Text style={labelStyle}>Message</Text>
            <Text style={messageStyle}>{message}</Text>

            <Hr style={hrStyle} />
            <Text style={metaStyle}>
              Submitted via {BUSINESS.name} website · {submittedAt}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle = {
  backgroundColor: "#f3f6fa",
  fontFamily: "IBM Plex Sans, Arial, sans-serif",
  padding: "24px 0",
};

const containerStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #c9d6e3",
  margin: "0 auto",
  maxWidth: "560px",
};

const headerStyle = {
  backgroundColor: "#002858",
  padding: "24px 28px",
  borderBottom: "4px solid #f57000",
};

const brandTextStyle = {
  color: "#d9e6f5",
  fontSize: "13px",
  margin: "0 0 6px",
};

const headingStyle = {
  color: "#ffffff",
  fontSize: "22px",
  fontWeight: 700,
  margin: 0,
};

const contentStyle = {
  padding: "24px 28px",
};

const labelStyle = {
  color: "#405266",
  fontSize: "12px",
  fontWeight: 600,
  margin: "0 0 4px",
};

const valueStyle = {
  color: "#0a1a2b",
  fontSize: "15px",
  margin: "0 0 16px",
};

const messageStyle = {
  backgroundColor: "#f3f6fa",
  borderLeft: "3px solid #1070d0",
  color: "#0a1a2b",
  fontSize: "14px",
  lineHeight: "1.6",
  margin: "0 0 16px",
  padding: "12px 14px",
  whiteSpace: "pre-wrap" as const,
};

const hrStyle = {
  borderColor: "#c9d6e3",
  margin: "20px 0 12px",
};

const metaStyle = {
  color: "#405266",
  fontSize: "12px",
  margin: 0,
};
