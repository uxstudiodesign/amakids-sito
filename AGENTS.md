# amakids-sito — istruzioni per agenti

<!-- securityops-openbao:start -->
## Credenziali e OpenBao — ogni sessione IA

Prima di operazioni con chiavi, provider, env o deploy leggere [docs/SECURITY_ACCESS.md](docs/SECURITY_ACCESS.md), che distingue gli ambienti realmente migrati da quelli ancora legacy. OpenBao è la fonte autorevole dei segreti migrati: usare strumenti approvati, identità nominativa/MFA o identità macchina limitata al progetto e all'ambiente; mai root o credenziali di recupero come integrazione. Non stampare, copiare in chat/memorie/knowledge/Git o ricreare in file `.env` i valori rimossi. I manifest contengono riferimenti, non chiavi. Se manca accesso o mapping verificato, fermare la sola operazione dipendente senza cercare una chiave globale in altri progetti. Questa regola sostituisce le precedenti indicazioni generiche di recuperare o sincronizzare segreti dagli env; non autorizza cancellazioni prima del collaudo del consumatore locale/CI. Nessun fallback automatico da sviluppo a produzione. Un aggiornamento KV non aggiorna da solo processi e workflow già avviati.
<!-- securityops-openbao:end -->
