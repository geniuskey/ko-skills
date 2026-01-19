---
name: azure-resource-visualizer
description: "Analyze Azure resource groups and generate detailed Mermaid architecture diagrams showing the relationships between individual resources"
---

# Azure Resource Visualizer

This skill examines Azure resource groups and generates detailed Mermaid architecture diagrams showing the relationships between individual resources.

## When to use this skill

Use this skill when you need to understand and document Azure infrastructure through visual diagrams.

## Core Process

The workflow follows four main steps:

1. **Resource Group Selection** - Discover and list available groups, awaiting user confirmation before proceeding
2. **Resource Analysis** - Query all resources and map their configurations, dependencies, and connections
3. **Diagram Construction** - Create Mermaid diagrams organized by logical layers (Network, Compute, Data, Security)
4. **Documentation** - Generate markdown files with embedded diagrams and detailed relationship explanations

## Key Requirements

- Analyze ALL resources without omission
- Include configuration details in node labels (SKUs, tiers, runtimes)
- Group logically using subgraphs
- Label connections with descriptive context
- Never modify or delete resources (read-only operations only)

## Output Standards

Diagrams use Mermaid syntax with top-to-bottom or left-to-right layouts. Documentation follows a structured format including:
- Resource inventories
- Architecture diagrams
- Relationship details
- Architectural notes

The skill is designed to help users understand complex Azure deployments through comprehensive visualization and professional documentation.
