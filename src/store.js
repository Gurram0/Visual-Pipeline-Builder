import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    
    // Generate unique IDs for nodes
    getNodeID: (type) => {
        const currentIDs = {...(get().nodeIDs || {})};
        if (!currentIDs[type]) {
            currentIDs[type] = 0;
        }
        currentIDs[type] += 1;
        set({nodeIDs: currentIDs});
        return `${type}-${currentIDs[type]}`;
    },
    
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    
    onConnect: (connection) => {
        const newEdge = {
            ...connection,
            type: 'smoothstep',
            animated: true,
            markerEnd: {
                type: MarkerType.Arrow,
                height: '20px',
                width: '20px'
            }
        };
      set({
            edges: addEdge(newEdge, get().edges),
      });
    },
    
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            [fieldName]: fieldValue
                        }
                    };
          }
          return node;
        }),
      });
    },
  }));
