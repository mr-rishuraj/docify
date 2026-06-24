/**
 * Intelligent file sorter that organizes documents in logical reading order
 */

interface SortableFile {
  id: string;
  name: string;
  priority: number;
  category: string;
}

const PRIORITY_PATTERNS = {
  // Introduction/Start (Priority 100+)
  introduction: {
    pattern: /^(readme|index|start|intro|introduction|overview|welcome|about|getting.?started|quick.?start|setup)/i,
    priority: 110,
    category: 'Start',
  },

  // Installation/Setup (Priority 90+)
  setup: {
    pattern: /^(install|setup|configuration|config|prerequisites|requirements|dependencies)/i,
    priority: 95,
    category: 'Setup',
  },

  // Getting Started/Tutorial (Priority 80+)
  tutorial: {
    pattern: /(guide|tutorial|walkthrough|example|demo|quickstart|quick.?guide|how.?to|getting.?started)/i,
    priority: 85,
    category: 'Guide',
  },

  // Core Features/Usage (Priority 70+)
  usage: {
    pattern: /(usage|features|functionality|how.?it.?works|basic|fundamentals|core|main)/i,
    priority: 75,
    category: 'Usage',
  },

  // Advanced Topics (Priority 60+)
  advanced: {
    pattern: /(advanced|expert|deep|internals|architecture|design|patterns|best.?practices|optimization|performance)/i,
    priority: 65,
    category: 'Advanced',
  },

  // API/Reference (Priority 50+)
  api: {
    pattern: /(api|reference|endpoints|methods|functions|classes|components|documentation|spec)/i,
    priority: 55,
    category: 'Reference',
  },

  // Troubleshooting (Priority 40+)
  troubleshooting: {
    pattern: /(troubleshoot|faq|common.?issues|errors|problems|debug|help|support)/i,
    priority: 45,
    category: 'Help',
  },

  // Examples (Priority 35+)
  examples: {
    pattern: /(example|sample|code|snippet|demo|use.?case)/i,
    priority: 38,
    category: 'Examples',
  },

  // Appendix/Additional (Priority 20+)
  appendix: {
    pattern: /(appendix|additional|extra|supplementary|notes|tips|tricks)/i,
    priority: 25,
    category: 'Appendix',
  },

  // Changelog/History (Priority 10+)
  changelog: {
    pattern: /(changelog|changes|history|releases|versions|updates|news|migration|upgrade)/i,
    priority: 15,
    category: 'History',
  },

  // Legal/Meta (Priority 1+)
  legal: {
    pattern: /(license|license.?md|contributing|code.?of.?conduct|authors|contributors|acknowledgments|credit)/i,
    priority: 5,
    category: 'Legal',
  },
};

/**
 * Calculate priority score for a file based on its name
 */
export function calculateFilePriority(fileName: string): { priority: number; category: string } {
  const fileNameLower = fileName.toLowerCase();

  // Check each pattern
  for (const [key, rule] of Object.entries(PRIORITY_PATTERNS)) {
    if (rule.pattern.test(fileNameLower)) {
      return {
        priority: rule.priority,
        category: rule.category,
      };
    }
  }

  // Default priority for files that don't match any pattern
  return {
    priority: 50,
    category: 'Content',
  };
}

/**
 * Sort files intelligently based on common document structure
 */
export function sortFilesIntelligently(
  files: Array<{ id: string; name: string; content: string; type?: string; size?: number }>,
): Array<{ id: string; name: string; content: string; type?: string; size?: number; priority: number; category: string }> {
  // Add priority to each file
  const filesWithPriority = files.map((file) => {
    const { priority, category } = calculateFilePriority(file.name);
    return {
      ...file,
      priority,
      category,
    };
  });

  // Sort by priority (descending)
  return filesWithPriority.sort((a, b) => b.priority - a.priority);
}

/**
 * Get category color for UI display
 */
export function getCategoryColor(category: string): string {
  const colorMap: { [key: string]: string } = {
    Start: 'bg-green-100 text-green-800 border-green-300',
    Setup: 'bg-blue-100 text-blue-800 border-blue-300',
    Guide: 'bg-purple-100 text-purple-800 border-purple-300',
    Usage: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    Advanced: 'bg-orange-100 text-orange-800 border-orange-300',
    Reference: 'bg-cyan-100 text-cyan-800 border-cyan-300',
    Help: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Examples: 'bg-pink-100 text-pink-800 border-pink-300',
    Appendix: 'bg-gray-100 text-gray-800 border-gray-300',
    History: 'bg-slate-100 text-slate-800 border-slate-300',
    Legal: 'bg-red-100 text-red-800 border-red-300',
    Content: 'bg-gray-100 text-gray-800 border-gray-300',
  };
  return colorMap[category] || colorMap.Content;
}

/**
 * Get category icon
 */
export function getCategoryIcon(category: string): string {
  const iconMap: { [key: string]: string } = {
    Start: '📖',
    Setup: '⚙️',
    Guide: '🗺️',
    Usage: '💡',
    Advanced: '🚀',
    Reference: '📚',
    Help: '🆘',
    Examples: '💻',
    Appendix: '📎',
    History: '⏱️',
    Legal: '⚖️',
    Content: '📄',
  };
  return iconMap[category] || '📄';
}
