import { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
  Typography,
  Card,
  CardBody,
} from "@material-tailwind/react";
import { ChevronDown } from "lucide-react";

function AccordionIcon({ open }) {
  return (
    <ChevronDown
      className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
    />
  );
}

export default function AccordionDemo() {
  const [open, setOpen] = useState(1);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  const faqs = [
    {
      id: 1,
      question: "What is Material Tailwind?",
      answer:
        "Material Tailwind is an easy to use components library for Tailwind CSS and Material Design. It provides a set of pre-built components that are fully customizable and accessible.",
    },
    {
      id: 2,
      question: "How to use Material Tailwind?",
      answer:
        "You can install Material Tailwind via npm and wrap your application with the ThemeProvider. Then you can use any of the components directly in your React application.",
    },
    {
      id: 3,
      question: "What can I do with Material Tailwind?",
      answer:
        "You can build beautiful and accessible user interfaces with Material Tailwind. It includes components like accordions, buttons, cards, forms, navigation, and much more.",
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Typography variant="h3" color="blue-gray" className="mb-6">
        Frequently Asked Questions
      </Typography>

      <Card shadow={true}>
        <CardBody className="p-4">
          {faqs.map((faq, index) => (
            <Accordion
              key={faq.id}
              open={open === faq.id}
              icon={<AccordionIcon open={open === faq.id} />}
              className={index !== faqs.length - 1 ? "border-b border-blue-gray-100" : ""}
            >
              <AccordionHeader
                onClick={() => handleOpen(faq.id)}
                className={`border-b-0 transition-colors ${
                  open === faq.id ? "text-blue-500" : ""
                }`}
              >
                <Typography variant="h6">{faq.question}</Typography>
              </AccordionHeader>
              <AccordionBody className="pt-0 pb-4">
                <Typography color="gray">
                  {faq.answer}
                </Typography>
              </AccordionBody>
            </Accordion>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
