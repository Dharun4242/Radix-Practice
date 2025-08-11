import * as React from "react";
import { Form } from "radix-ui";
import { cn } from "../utils/cs";
import Button from "../components/Button";

const FormDemo = () => (
  <>
    <Form.Root
      className={cn(
        "w-[300px] rounded-lg border border-gray-300 bg-white p-4 shadow-lg"
      )}
    >
      <Form.Field className={cn("mb-4 grid")} name="email">
        <div className={cn("flex items-baseline justify-between")}>
          <Form.Label className={cn("text-sm font-semibold text-gray-800")}>
            Email
          </Form.Label>
          <Form.Message
            className={cn("text-xs text-red-500")}
            match="valueMissing"
          >
            Please enter your email
          </Form.Message>
          <Form.Message
            className={cn("text-xs text-red-500")}
            match="typeMismatch"
          >
            Please provide a valid email
          </Form.Message>
        </div>
        <Form.Control asChild>
          <input
            className={cn(
              "h-[38px] w-full rounded-md border border-gray-300 px-3 text-sm text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
            )}
            type="email"
            placeholder="you@example.com"
            required
          />
        </Form.Control>
      </Form.Field>

      <Form.Field className={cn("mb-4 grid")} name="question">
        <div className={cn("flex items-baseline justify-between")}>
          <Form.Label className={cn("text-sm font-semibold text-gray-800")}>
            Question
          </Form.Label>
          <Form.Message
            className={cn("text-xs text-red-500")}
            match="valueMissing"
          >
            Please enter a question
          </Form.Message>
        </div>
        <Form.Control asChild>
          <textarea
            className={cn(
              "min-h-[80px] w-full resize-none rounded-md border border-gray-300 p-3 text-sm text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
            )}
            placeholder="Write your question here..."
            required
          />
        </Form.Control>
      </Form.Field>

      <Form.Submit asChild>
        <button
          className={cn(
            "mt-2 h-[38px] w-full rounded-md bg-gradient-to-r from-blue-500 to-blue-600 text-sm font-medium text-white shadow-md transition hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          )}
        >
          Post Question
        </button>
      </Form.Submit>
    </Form.Root>
    <div className="space-x-2 p-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline" className="bg-black text-white">
        Outline
      </Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  </>
);

export default FormDemo;
