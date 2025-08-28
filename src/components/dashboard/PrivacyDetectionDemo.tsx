import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Scan, Eye, EyeOff, AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PIIMatch {
  type: string;
  value: string;
  start: number;
  end: number;
  confidence: number;
}

const sampleText = `Patient: John Smith, DOB: 03/15/1985, SSN: 123-45-6789
Contact: (555) 123-4567, Email: john.smith@email.com
Address: 123 Main St, City, State 12345
Medical Record #: MRN-2024-001234
Insurance: Policy #AB123456789, Group #XYZ789
Notes: Patient presents with chest pain, referred by Dr. Sarah Johnson.
Lab Results: Glucose 95 mg/dL, reviewed on 01/20/2024.`;

const piiPatterns = [
  { type: "SSN", pattern: /\b\d{3}-\d{2}-\d{4}\b/g, severity: "critical" },
  { type: "Phone", pattern: /\b\(\d{3}\)\s?\d{3}-\d{4}\b/g, severity: "medium" },
  { type: "Email", pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, severity: "medium" },
  { type: "Medical Record", pattern: /MRN-\d{4}-\d{6}/g, severity: "critical" },
  { type: "Address", pattern: /\b\d+\s+\w+\s+(St|Street|Ave|Avenue|Rd|Road|Dr|Drive|Blvd|Boulevard)\b/gi, severity: "medium" },
  { type: "DOB", pattern: /\b\d{1,2}\/\d{1,2}\/\d{4}\b/g, severity: "critical" },
  { type: "Insurance", pattern: /Policy #[A-Z0-9]+|Group #[A-Z0-9]+/g, severity: "medium" },
  { type: "Name", pattern: /\b[A-Z][a-z]+\s+[A-Z][a-z]+\b/g, severity: "medium" },
];

export const PrivacyDetectionDemo = () => {
  const [inputText, setInputText] = useState(sampleText);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [piiMatches, setPiiMatches] = useState<PIIMatch[]>([]);
  const [showRedacted, setShowRedacted] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const { toast } = useToast();

  const scanForPII = async () => {
    setIsScanning(true);
    setScanProgress(0);
    setHasScanned(false);

    // Simulate scanning progress
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const matches: PIIMatch[] = [];
    piiPatterns.forEach(pattern => {
      const regex = new RegExp(pattern.pattern);
      let match;
      while ((match = regex.exec(inputText)) !== null) {
        matches.push({
          type: pattern.type,
          value: match[0],
          start: match.index,
          end: match.index + match[0].length,
          confidence: 85 + Math.random() * 14 // 85-99% confidence
        });
      }
    });

    setPiiMatches(matches);
    setIsScanning(false);
    setHasScanned(true);
    setScanProgress(100);

    toast({
      title: "PII Scan Complete",
      description: `Found ${matches.length} potential PII entities`,
    });
  };

  const getRedactedText = () => {
    let redacted = inputText;
    const sortedMatches = [...piiMatches].sort((a, b) => b.start - a.start);
    
    sortedMatches.forEach(match => {
      const replacement = "█".repeat(match.value.length);
      redacted = redacted.substring(0, match.start) + replacement + redacted.substring(match.end);
    });
    
    return redacted;
  };

  const getHighlightedText = () => {
    if (piiMatches.length === 0) return inputText;
    
    let highlighted = "";
    let lastIndex = 0;
    
    const sortedMatches = [...piiMatches].sort((a, b) => a.start - b.start);
    
    sortedMatches.forEach((match, index) => {
      highlighted += inputText.substring(lastIndex, match.start);
      const severity = piiPatterns.find(p => p.type === match.type)?.severity || "medium";
      const colorClass = severity === "critical" ? "bg-privacy-critical-bg text-privacy-critical" : "bg-privacy-medium-bg text-privacy-medium";
      highlighted += `<span class="${colorClass} px-1 rounded font-medium" title="${match.type} (${match.confidence.toFixed(1)}% confidence)">${match.value}</span>`;
      lastIndex = match.end;
    });
    
    highlighted += inputText.substring(lastIndex);
    return highlighted;
  };

  const getSeverityBadge = (type: string) => {
    const pattern = piiPatterns.find(p => p.type === type);
    const severity = pattern?.severity || "medium";
    return severity === "critical" ? "privacy-badge-critical" : "privacy-badge-medium";
  };

  return (
    <Card className="shadow-medium">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Scan className="h-5 w-5 text-primary" />
          <span>Live PII Detection Demo</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Healthcare Document Text</label>
          <Textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste healthcare document content to scan for PII..."
            className="min-h-32 font-mono text-sm"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Button 
            onClick={scanForPII} 
            disabled={isScanning || !inputText.trim()}
            className="bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            <Scan className="h-4 w-4 mr-2" />
            {isScanning ? "Scanning..." : "Scan for PII"}
          </Button>
          
          {hasScanned && (
            <Button
              variant="outline"
              onClick={() => setShowRedacted(!showRedacted)}
            >
              {showRedacted ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
              {showRedacted ? "Show Original" : "Show Redacted"}
            </Button>
          )}
        </div>

        {isScanning && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Scanning for PII patterns...</span>
              <span className="text-sm text-muted-foreground">{Math.round(scanProgress)}%</span>
            </div>
            <Progress value={scanProgress} className="h-2" />
          </div>
        )}

        {hasScanned && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-accent/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">{piiMatches.length}</div>
                <div className="text-sm text-muted-foreground">PII Entities Found</div>
              </div>
              <div className="text-center p-3 bg-accent/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {piiMatches.length > 0 ? Math.round(piiMatches.reduce((acc, m) => acc + m.confidence, 0) / piiMatches.length) : 0}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Confidence</div>
              </div>
              <div className="text-center p-3 bg-accent/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {piiMatches.filter(m => piiPatterns.find(p => p.type === m.type)?.severity === "critical").length}
                </div>
                <div className="text-sm text-muted-foreground">High Risk Items</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center space-x-2">
                <span>{showRedacted ? "Redacted Preview" : "Detected PII Highlighted"}</span>
                {piiMatches.length > 0 && (
                  <div className="flex items-center space-x-1">
                    <AlertTriangle className="h-4 w-4 text-privacy-medium" />
                    <CheckCircle className="h-4 w-4 text-privacy-safe" />
                  </div>
                )}
              </label>
              <div 
                className="p-3 bg-muted/50 rounded-lg border font-mono text-sm whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ 
                  __html: showRedacted ? getRedactedText() : getHighlightedText() 
                }}
              />
            </div>

            {piiMatches.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Detected Entities</label>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(piiMatches.map(m => m.type))).map(type => {
                    const count = piiMatches.filter(m => m.type === type).length;
                    return (
                      <Badge
                        key={type}
                        className={getSeverityBadge(type)}
                      >
                        {type} ({count})
                      </Badge>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};