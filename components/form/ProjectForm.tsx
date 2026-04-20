"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select, Label } from "@/components/ui/Input";
import { PROJECT_TYPES } from "@/lib/types";
import { Sparkles, ArrowRight } from "@/components/icons";
import { usePlanStore } from "@/lib/store";
import type { Complexity, ProjectInput } from "@/lib/types";


export function ProjectForm() {
  const router = useRouter();
  const { setInput, setPlan, setLoading, setError, reset } = usePlanStore();

  const [type, setType] = useState<string>(PROJECT_TYPES[0]);
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [timelineWeeks, setTimelineWeeks] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [complexity, setComplexity] = useState<Complexity>("medium");
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLocalError(null);

    if (!type.trim()) {
      setLocalError("Please enter a project type.");
      return;
    }
    if (description.trim().length < 20) {
      setLocalError("Please describe your project in at least 20 characters.");
      return;
    }

    const payload: ProjectInput = {
      type,
      description: description.trim(),
      budget: budget.trim() || undefined,
      timelineWeeks: timelineWeeks ? Number(timelineWeeks) : undefined,
      teamSize: teamSize ? Number(teamSize) : undefined,
      complexity,
    };

    reset();
    setInput(payload);
    setLoading(true);
    router.push("/dashboard");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setPlan(data.plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="card noise p-8 md:p-10 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="type">Project Type / Industry</Label>
          <Input
            id="type"
            list="project-types"
            value={type}
            onChange={(e) => setType(e.target.value)}
            placeholder="e.g. Oil & Gas, SaaS, Construction…"
            autoComplete="off"
          />
          <datalist id="project-types">
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
        <div>
          <Label htmlFor="complexity">Complexity</Label>
          <Select
            id="complexity"
            value={complexity}
            onChange={(e) => setComplexity(e.target.value as Complexity)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what you're building, who it's for, and key features…"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div>
          <Label htmlFor="budget">Budget (optional)</Label>
          <Input
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="$50k"
          />
        </div>
        <div>
          <Label htmlFor="timelineWeeks">Timeline (weeks)</Label>
          <Input
            id="timelineWeeks"
            type="number"
            min={1}
            value={timelineWeeks}
            onChange={(e) => setTimelineWeeks(e.target.value)}
            placeholder="12"
          />
        </div>
        <div>
          <Label htmlFor="teamSize">Team Size</Label>
          <Input
            id="teamSize"
            type="number"
            min={1}
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            placeholder="5"
          />
        </div>
      </div>

      {localError && (
        <p className="text-sm text-rose-400">{localError}</p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button type="submit" size="lg" className="flex-1">
          <Sparkles className="h-4 w-4" />
          Generate Project Plan
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </motion.form>
  );
}
