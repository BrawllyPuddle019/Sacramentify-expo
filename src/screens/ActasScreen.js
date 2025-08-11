import React, { useEffect, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  ActivityIndicator, 
  RefreshControl,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  ScrollView,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { getActas, logout } from '../services/api';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import styles from './ActasScreen.styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ActasScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  // Función para cerrar sesión
  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };
  const [actas, setActas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredActas, setFilteredActas] = useState([]);
  const [selectedActa, setSelectedActa] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [pagination, setPagination] = useState({});

  const fetchActas = async (refresh = false) => {
    try {
      if (refresh) setRefreshing(true);
      else setLoading(true);

      const response = await getActas();
      
      if (response && response.success && Array.isArray(response.data)) {
        // Invertir el orden para mostrar las más recientes arriba
        const ordered = [...response.data].reverse();
        setActas(ordered);
        setFilteredActas(ordered);
        setPagination(response.pagination || {});
      } else {
        setActas([]);
        setFilteredActas([]);
        Alert.alert('Error', 'No se pudieron cargar las actas');
      }
    } catch (error) {
      console.error('Error fetching actas:', error);
      setActas([]);
      setFilteredActas([]);
      Alert.alert('Error', 'Error de conexión. Verifique su internet.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchActas();
  }, []);

  // Filtrar actas en tiempo real
  useEffect(() => {
    if (!searchText.trim()) {
      setFilteredActas(actas);
      return;
    }

    const filtered = actas.filter(acta => {
      const searchLower = searchText.toLowerCase();
      
      // Buscar en información básica del acta
      const matchesBasic = 
        (acta.libro && acta.libro.toString().toLowerCase().includes(searchLower)) ||
        (acta.folio && acta.folio.toString().toLowerCase().includes(searchLower)) ||
        (acta.numero_consecutivo && acta.numero_consecutivo.toString().toLowerCase().includes(searchLower)) ||
        (acta.fecha && acta.fecha.toLowerCase().includes(searchLower));

      // Buscar en tipo de sacramento
      const matchesTipo = 
        acta.tipoActa && (
          acta.tipoActa.nombre.toLowerCase().includes(searchLower) ||
          (acta.tipoActa.nombre_sacramento && acta.tipoActa.nombre_sacramento.toLowerCase().includes(searchLower))
        );

      // Buscar en personas
      const matchesPersona = 
        (acta.persona_principal && acta.persona_principal.nombre_completo.toLowerCase().includes(searchLower)) ||
        (acta.persona_secundaria && acta.persona_secundaria.nombre_completo.toLowerCase().includes(searchLower));

      // Buscar en ermita
      const matchesErmita = 
        acta.ermita && acta.ermita.nombre.toLowerCase().includes(searchLower);

      return matchesBasic || matchesTipo || matchesPersona || matchesErmita;
    });

    setFilteredActas(filtered);
  }, [searchText, actas]);

  const onRefresh = useCallback(() => {
    fetchActas(true);
  }, []);

  const openActaDetail = (acta) => {
    setSelectedActa(acta);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedActa(null);
  };

  const renderActaItem = ({ item, index }) => {
    // Determinar el título principal basado en el tipo de sacramento
    let tituloPersonas = '';
    if (item.persona_principal && item.persona_secundaria) {
      // Matrimonio
      tituloPersonas = `${item.persona_principal.nombre_completo} y ${item.persona_secundaria.nombre_completo}`;
    } else if (item.persona_principal) {
      // Bautizo, Confirmación, etc.
      tituloPersonas = item.persona_principal.nombre_completo;
    }

    return (
      <TouchableOpacity 
        style={styles.actaCard} 
        onPress={() => openActaDetail(item)}
        activeOpacity={0.7}
      >
        {/* Header con tipo de sacramento y número */}
        <View style={styles.actaHeader}>
          <View style={styles.headerLeft}>
            <Text style={styles.sacramentoText}>
              {item.tipoActa?.nombre_sacramento || item.tipoActa?.nombre || 'Sin sacramento'}
            </Text>
            <Text style={styles.numeroConsecutivo}>
              N° {index + 1}
            </Text>
          </View>
          <Icon name="chevron-right" size={24} color="#666" />
        </View>

        {/* Personas principales */}
        {tituloPersonas && (
          <Text style={styles.personasText} numberOfLines={2}>
            {tituloPersonas}
          </Text>
        )}

        {/* Información del acta */}
        <View style={styles.actaInfo}>
          <View style={styles.infoRow}>
            <Icon name="event" size={16} color="#666" />
            <Text style={styles.infoText}>
              Fecha: {item.fecha || 'No especificada'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Icon name="book" size={16} color="#666" />
            <Text style={styles.infoText}>
              Libro: {item.libro || 'N/A'}, Folio: {item.folio || 'N/A'}
            </Text>
          </View>

          {item.ermita && (
            <View style={styles.infoRow}>
              <Icon name="location-on" size={16} color="#666" />
              <Text style={styles.infoText} numberOfLines={1}>
                {item.ermita.nombre}
              </Text>
            </View>
          )}

          {item.sacerdote_celebrante && (
            <View style={styles.infoRow}>
              <Icon name="person" size={16} color="#666" />
              <Text style={styles.infoText} numberOfLines={1}>
                {item.sacerdote_celebrante.nombre}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderActaDetail = () => {
    if (!selectedActa) return null;

    return (
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          {/* Header del modal */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Detalles del Acta</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Información principal */}
            <View style={styles.detailSection}>
              <Text style={styles.sectionTitle}>
                {selectedActa.tipoActa?.nombre_sacramento || selectedActa.tipoActa?.nombre || 'Sacramento'}
              </Text>
              
              {selectedActa.numero_consecutivo && (
                <Text style={styles.numeroDetail}>
                  Acta N° {selectedActa.numero_consecutivo}
                </Text>
              )}

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Fecha:</Text>
                <Text style={styles.detailValue}>{selectedActa.fecha || 'No especificada'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Libro:</Text>
                <Text style={styles.detailValue}>{selectedActa.libro || 'N/A'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Fojas:</Text>
                <Text style={styles.detailValue}>{selectedActa.fojas || 'N/A'}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Folio:</Text>
                <Text style={styles.detailValue}>{selectedActa.folio || 'N/A'}</Text>
              </View>
            </View>

            {/* Personas principales */}
            {(selectedActa.persona_principal || selectedActa.persona_secundaria) && (
              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>Personas</Text>
                
                {selectedActa.persona_principal && (
                  <View style={styles.personaDetail}>
                    <Text style={styles.personaLabel}>
                      {selectedActa.persona_secundaria ? 'Primera persona:' : 'Persona:'}
                    </Text>
                    <Text style={styles.personaName}>
                      {selectedActa.persona_principal.nombre_completo}
                    </Text>
                  </View>
                )}

                {selectedActa.persona_secundaria && (
                  <View style={styles.personaDetail}>
                    <Text style={styles.personaLabel}>Segunda persona:</Text>
                    <Text style={styles.personaName}>
                      {selectedActa.persona_secundaria.nombre_completo}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {/* Ermita */}
            {selectedActa.ermita && (
              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>Lugar</Text>
                <Text style={styles.detailValue}>{selectedActa.ermita.nombre}</Text>
              </View>
            )}

            {/* Celebrantes */}
            {(selectedActa.sacerdote_celebrante || selectedActa.sacerdote_asistente || selectedActa.obispo_celebrante) && (
              <View style={styles.detailSection}>
                <Text style={styles.sectionTitle}>Celebrantes</Text>
                
                {selectedActa.sacerdote_celebrante && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Sacerdote Celebrante:</Text>
                    <Text style={styles.detailValue}>{selectedActa.sacerdote_celebrante.nombre}</Text>
                  </View>
                )}

                {selectedActa.sacerdote_asistente && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Sacerdote Asistente:</Text>
                    <Text style={styles.detailValue}>{selectedActa.sacerdote_asistente.nombre}</Text>
                  </View>
                )}

                {selectedActa.obispo_celebrante && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Obispo Celebrante:</Text>
                    <Text style={styles.detailValue}>{selectedActa.obispo_celebrante.nombre}</Text>
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>
    );
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Icon name="article" size={64} color="#ccc" />
      <Text style={styles.emptyTitle}>No hay actas disponibles</Text>
      <Text style={styles.emptySubtitle}>
        {searchText ? 'No se encontraron resultados para tu búsqueda' : 'Aún no se han registrado actas'}
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.headerContainer, { paddingTop: 20 + (insets.top || 0) }]}> 
      <View style={styles.headerTop}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Actas Sacramentales</Text>
          {pagination.total && (
            <Text style={styles.headerSubtitle}>
              Total: {pagination.total} registros
            </Text>
          )}
        </View>
  {/* Botón de salir eliminado, ahora solo en Perfil */}
      </View>
    </View>
  );

  const renderFooter = () => {
    if (!loading && filteredActas.length > 0) {
      return (
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Mostrando {filteredActas.length} de {pagination.total || filteredActas.length} actas
          </Text>
        </View>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#32465b" />
        <ActivityIndicator size="large" color="#32465b" />
        <Text style={styles.loadingText}>Cargando actas...</Text>
      </View>
    );
  }

  return (
  <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#32465b" />
      
      {/* Header */}
      {renderHeader()}

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre, libro, folio, sacramento..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#999"
          returnKeyType="search"
        />
        {searchText ? (
          <TouchableOpacity onPress={() => setSearchText('')} style={styles.clearButton}>
            <Icon name="clear" size={20} color="#666" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Lista de actas */}
      <FlatList
        data={filteredActas}
        renderItem={renderActaItem}
        keyExtractor={(item) => item.cve_actas?.toString() || Math.random().toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={renderEmptyList}
        ListFooterComponent={renderFooter}
        contentContainerStyle={filteredActas.length === 0 ? styles.emptyListContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Modal de detalles */}
      {renderActaDetail()}
    </View>
  );
}