import { useCreateSubmission } from "@workspace/api-client-react";
import { useI18n } from "@/lib/i18n";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

const submissionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  websiteUrl: z.string().url("Must be a valid URL"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().optional(),
  submitterEmail: z.string().email("Must be a valid email").optional().or(z.literal("")),
});

type FormValues = z.infer<typeof submissionSchema>;

export default function Submit() {
  const { t } = useI18n();
  const [isSuccess, setIsSuccess] = useState(false);
  const createSubmission = useCreateSubmission();

  const form = useForm<FormValues>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      name: "",
      websiteUrl: "",
      description: "",
      category: "",
      submitterEmail: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    createSubmission.mutate({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="flex-1 w-full py-20 px-4 flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary/20">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">{t("submit.success")}</h2>
            <p className="text-muted-foreground">Your suggested AI tool has been sent to our curators.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => {
              setIsSuccess(false);
              form.reset();
            }}
            className="mt-8"
          >
            {t("submit.submit_another")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full py-16 px-4">
      <div className="max-w-xl mx-auto space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">{t("submit.title")}</h1>
          <p className="text-lg text-muted-foreground font-light">{t("submit.description")}</p>
        </div>

        <div className="p-8 rounded-2xl bg-card border border-card-border shadow-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("submit.name")}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. ChatGPT" className="bg-secondary/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="websiteUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("submit.website")}</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." type="url" className="bg-secondary/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("submit.desc")}</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Briefly describe what this AI tool does..." 
                        className="bg-secondary/50 resize-none h-32"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("submit.category")}</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Text Generation" className="bg-secondary/50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="submitterEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("submit.email")}</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" type="email" className="bg-secondary/50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-medium rounded-xl"
                disabled={createSubmission.isPending}
              >
                {createSubmission.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                {t("submit.button")}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
