import { useState } from 'react';
import { FlatList, StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';

type HistoryItem = {
    id: string;
    title: string;
    status: string;
    updatedAt: string;
};

type Props = {
    history: HistoryItem[];
    onBack: () => void;
};

export default function HistorialTareas({ history, onBack }: Props) {

    const [searchText, setSearchText] = useState('');
    const filteredHistory = history
    .filter((item) =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
    )
    .sort((a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack}>
                    <Text style={styles.backButton}>←</Text>
                </TouchableOpacity>

                <Text style={styles.title}>Historial</Text>
            </View>

            <View style={styles.searchContainer}>

                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar tareas..."
                    value={searchText}
                    onChangeText={setSearchText}
                />
            </View>

            <FlatList
                data={filteredHistory}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.task}>
                        <Text style={styles.taskTitle}>{item.title}</Text>
                        <Text style={[styles.status,
                        item.status === 'Completada'
                            ? styles.completed
                            : styles.deleted,
                        ]}
                        >
                            {item.status}
                        </Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        {searchText.trim() === ''
                            ? 'No hay registros en el historial'
                            : 'No se encontraron resultados'}
                    </Text>
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
        paddingTop: 60,
    },

    title: {
        fontSize: 40,
        fontWeight: 'bold',
    },

    task: {
        padding: 15,
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#acabab',
        borderRadius: 8,
    },

    taskTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },

    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 30,
    },

    status: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 8,
    },

    completed: {
        color: '#15803D',
    },

    deleted: {
        color: '#B91C1C',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },

    backButton: {
        fontSize: 30,
        fontWeight: 'bold',
        marginRight: 15,
    },

    searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    borderWidth: 0,
    backgroundColor: 'transparent',
},

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#acabab',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 15,
    },

});