import { StyleSheet } from "react-native";

export const colors = {
  background: "#0B1026",
  card: "#111936",
  cardLight: "#172044",
  portalGreen: "#97CE4C",
  portalBlue: "#00B5CC",
  text: "#FFFFFF",
  textMuted: "#A7B3D1",
  danger: "#FF4D6D",
  warning: "#FACC15",
  border: "#26345F",
};

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingVertical: 36,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 34,
  },
  title: {
    color: colors.portalGreen,
    fontSize: 36,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 24,
  },
  link: {
    color: colors.portalBlue,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 18,
  },
});

export const registerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingVertical: 36,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 34,
  },
  title: {
    color: colors.portalGreen,
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 24,
  },
  link: {
    color: colors.portalBlue,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 18,
  },
});

export const inputStyles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 6,
  },
  inputWrapper: {
    position: "relative",
  },
  input: {
    height: 50,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingRight: 46,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.cardLight,
  },
  inputError: {
    borderColor: colors.danger,
  },
  eyeIcon: {
    position: "absolute",
    right: 14,
    top: 12,
  },
  errorText: {
    fontSize: 12,
    color: colors.danger,
    marginTop: 4,
  },
});

export const buttonStyles = StyleSheet.create({
  button: {
    width: "100%",
    minHeight: 56,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginTop: 12,
    borderWidth: 1.5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  disabledButton: {
    opacity: 0.65,
  },
});

export const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  text: {
    marginTop: 12,
    fontSize: 16,
    color: colors.textMuted,
    textAlign: "center",
  },
});

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: colors.cardLight,
    marginRight: 14,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 6,
  },
  info: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 3,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.background,
  },
});

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: colors.portalGreen,
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
  },
  logoutButton: {
    width: 88,
    minHeight: 42,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 0,
    borderRadius: 14,
  },
  searchInput: {
    backgroundColor: colors.cardLight,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  messageContainer: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 18,
    marginTop: 18,
    marginBottom: 12,
    alignItems: "center",
  },
  errorText: {
    color: colors.danger,
    fontSize: 15,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "600",
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 15,
    textAlign: "center",
    fontWeight: "600",
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 30,
  },
});

export const detailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 30,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 14,
  },
  image: {
    width: 145,
    height: 145,
    borderRadius: 73,
    borderWidth: 3,
    borderColor: colors.portalGreen,
    backgroundColor: colors.cardLight,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  name: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  statusBadge: {
    alignSelf: "center",
    backgroundColor: colors.portalGreen,
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 6,
    marginBottom: 14,
  },
  statusText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: "800",
  },
  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 7,
  },
  label: {
    color: colors.portalBlue,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 2,
  },
  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  messageContainer: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: 20,
    margin: 20,
    alignItems: "center",
  },
  errorText: {
    color: colors.danger,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 14,
    fontWeight: "600",
  },
});
