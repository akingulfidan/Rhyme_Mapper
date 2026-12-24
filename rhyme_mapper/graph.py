import networkx as nx


def generate_effect_graph(comparator, word_array, lexicon):
    """
    Creates a directed graph for the chosen effect each word is a node in the graph,
    the fucntion iterates over words following each word and matches the word with
    the closest recurring instance of the effect adding an edge
    """
    graph = nx.DiGraph()

    nodes = [
        (line_idx, word_idx)
        for line_idx, line in enumerate(word_array)
        for word_idx, _ in enumerate(line)
    ]

    graph.add_nodes_from(nodes)

    for idx, source in enumerate(nodes):
        source_word = word_array[source[0]][source[1]]

        for target in nodes[idx + 1 :]:
            target_word = word_array[target[0]][target[1]]

            if comparator(source_word, target_word, lexicon):
                graph.add_edge(source, target)
                break

    return graph

def return_effect_instance_array_serialized(effect_graph):
    """
    Effect graph is constructed in a way such that 
    each different instance of the effect forms a weakly connected component.
    This function gets and serializes the subrgraphs induced by those components
    and returns them in a list
    """
    instance_array = []
    for component in nx.weakly_connected_components(effect_graph):
        if len(component) > 1: # Not interested in generating 1 node subgraphs
           instance_array.append(nx.node_link_data(effect_graph.subgraph(component)))

    return instance_array
