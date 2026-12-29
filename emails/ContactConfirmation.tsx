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

interface ContactConfirmationProps {
  name: string;
  serviceLabel: string;
}

// Confirmation email dispatched to the visitor only when CONTACT_FROM_EMAIL uses a verified
// custom domain; omits promises or turnaround times beyond factual contact details.
export function ContactConfirmation({
  name,
  serviceLabel,
}: ContactConfirmationProps) {
  return (
    <Html>
      <Head />
      <Preview>
        We received your enquiry at {BUSINESS.name}
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerStyle}>
            <Heading style={headingStyle}>{BUSINESS.name}</Heading>
          </Section>
          <Section style={contentStyle}>
            <Text style={textStyle}>Hello {name},</Text>
            <Text style={textStyle}>
              Thank you for contacting {BUSINESS.name} about{" "}
              <strong>{serviceLabel}</strong>. Your message has been received by{" "}
              {BUSINESS.ownerName}.
            </Text>
            <Text style={textStyle}>
              If you would like to speak directly, call or message{" "}
              <strong>{BUSINESS.phoneDisplay}</strong>.
            </Text>
            <Hr style={hrStyle} />
            <Text style={metaStyle}>
              {BUSINESS.name} · {BUSINESS.fullAddress}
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
  padding: "20px 28px",
  borderBottom: "4px solid #f57000",
};

const headingStyle = {
  color: "#ffffff",
  fontSize: "20px",
  fontWeight: 700,
  margin: 0,
};

const contentStyle = {
  padding: "24px 28px",
};

const textStyle = {
  color: "#0a1a2b",
  fontSize: "15px",
  lineHeight: "1.6",
  margin: "0 0 14px",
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
