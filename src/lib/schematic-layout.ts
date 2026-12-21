import type {
  CardSchematic,
  Project,
  SchematicEdge,
  SchematicNode,
  SchematicTone,
} from '@/types/content';

export const SCHEMATIC_VIEWBOX_W = 820;
export const SCHEMATIC_NODE_W = 152;
export const SCHEMATIC_NODE_H = 60;
export const SCHEMATIC_MARGIN_X = 10;
const COL_STEP = 162;
const ROW_Y: readonly [number, number] = [44, 174];

export function schematicNodeRect(node: SchematicNode): {
  readonly x: number;
  readonly y: number;
  readonly cx: number;
  readonly cy: number;
} {
  const x = SCHEMATIC_MARGIN_X + node.col * COL_STEP;
  const y = ROW_Y[node.row];
  return { x, y, cx: x + SCHEMATIC_NODE_W / 2, cy: y + SCHEMATIC_NODE_H / 2 };
}

export function schematicToneStroke(tone: SchematicTone | undefined): string {
  switch (tone) {
    case 'accent':
      return 'var(--accent)';
    case 'accent-2':
      return 'var(--accent-2)';
    case 'danger':
      return 'var(--danger)';
    default:
      return 'var(--line-strong)';
  }
}

export function schematicNodeFill(tone: SchematicTone | undefined): string {
  return tone === 'accent' ? 'var(--accent-soft)' : 'var(--surface-2)';
}

export function schematicSublabelFill(tone: SchematicTone | undefined): string {
  switch (tone) {
    case 'accent':
      return 'var(--accent-text)';
    case 'accent-2':
      return 'var(--accent-2)';
    case 'danger':
      return 'var(--danger)';
    default:
      return 'var(--fg-muted)';
  }
}

export function buildSchematicEdgePath(from: SchematicNode, to: SchematicNode): string {
  const a = schematicNodeRect(from);
  const b = schematicNodeRect(to);

  if (from.row === to.row) {
    const startX = from.col < to.col ? a.x + SCHEMATIC_NODE_W : a.x;
    const endX = from.col < to.col ? b.x : b.x + SCHEMATIC_NODE_W;
    return `M${startX} ${a.cy} H${endX}`;
  }

  if (from.col === to.col) {
    const startY = from.row < to.row ? a.y + SCHEMATIC_NODE_H : a.y;
    const endY = from.row < to.row ? b.y : b.y + SCHEMATIC_NODE_H;
    return `M${a.cx} ${startY} V${endY}`;
  }

  const startY = from.row < to.row ? a.y + SCHEMATIC_NODE_H : a.y;
  const endX = from.col < to.col ? b.x : b.x + SCHEMATIC_NODE_W;
  return `M${a.cx} ${startY} V${b.cy} H${endX}`;
}

/**
 * Resolves a project's thumbnail schematic without hardcoded slug checks:
 * 1) Verified hand-crafted `project.schematic` metadata (clean, non-truncated labels)
 * 2) Live `explorer.graph` when `explorer.kind === 'pipeline'` and no compact schematic is defined
 * 3) Generic stack-flow fallback for future projects
 */
export function resolveCardSchematic(project: Project): CardSchematic {
  if (project.schematic) {
    return project.schematic;
  }

  if (project.explorer.kind === 'pipeline' && project.explorer.graph.nodes.length > 0) {
    const nodes: SchematicNode[] = project.explorer.graph.nodes.slice(0, 5).map((n, idx) => ({
      id: n.id,
      label: n.data.title,
      sublabel: n.data.chips[0] ?? n.data.category,
      col: idx,
      row: 0,
      tone: n.data.category === 'dlq' ? 'danger' : idx === 2 ? 'accent' : 'default',
    }));
    const edges: SchematicEdge[] = nodes.slice(0, -1).map((n, idx) => ({
      from: n.id,
      to: nodes[idx + 1]?.id ?? n.id,
    }));
    return {
      ariaLabel: project.title,
      headerLeft: project.archetype.en,
      headerRight: `${project.explorer.graph.nodes.length} nodes · ${project.explorer.graph.edges.length} edges`,
      nodes,
      edges,
      evidence: [],
    };
  }

  const groups = project.stack.slice(0, 5);
  const nodes: SchematicNode[] = groups.map((group, idx) => ({
    id: `stage-${idx}`,
    label: (group.items[0] ?? group.label.en).slice(0, 15),
    sublabel: (group.items[1] ?? '').slice(0, 18),
    col: idx,
    row: 0,
    tone: idx === 1 ? 'accent' : 'default',
  }));
  const edges: SchematicEdge[] = nodes.slice(0, -1).map((n, idx) => ({
    from: n.id,
    to: nodes[idx + 1]?.id ?? n.id,
  }));

  return {
    ariaLabel: project.title,
    headerLeft: project.archetype.en,
    headerRight: project.lifecycle.join(' → '),
    nodes,
    edges,
    evidence: [],
  };
}
