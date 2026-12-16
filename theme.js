async function chargerThemeUtilisateur() {
    try {
        const {
            data: themeUtilisateur,
            error: erreurTheme
        } = await themeClient
            .from("themes_utilisateurs")
            .select(`
                theme_id,
                option_metallique,
                option_degrade,
                couleur_secondaire,
                couleur_personnalisee
            `)
            .maybeSingle();

        if (erreurTheme) {
            console.error(
                "Erreur récupération thème utilisateur :",
                erreurTheme
            );
            return false;
        }

        if (!themeUtilisateur || !themeUtilisateur.theme_id) {
            console.warn("Aucun thème actif trouvé.");
            reinitialiserFond();
            return false;
        }

        let themeComplet = { ...themeUtilisateur };

        if (themeUtilisateur.theme_id === "theme-exclusif") {
            const {
                data: themes,
                error: erreurCatalogue
            } = await themeClient.rpc("lister_themes_boutique");

            if (erreurCatalogue) {
                console.error(
                    "Erreur récupération du catalogue des thèmes :",
                    erreurCatalogue
                );
                return false;
            }

            const themeCatalogue = (themes || []).find(
                theme => theme.id === themeUtilisateur.theme_id
            );

            if (!themeCatalogue) {
                console.error(
                    "Le thème exclusif est absent du catalogue ou inactif."
                );
                return false;
            }

            themeComplet = {
                ...themeComplet,
                ...themeCatalogue
            };
        }

        appliquerTheme(themeComplet);
        return true;

    } catch (error) {
        console.error("Erreur système thème :", error);
        return false;
    }
}