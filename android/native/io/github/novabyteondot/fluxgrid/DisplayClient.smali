.class final Lio/github/novabyteondot/fluxgrid/DisplayClient;
.super Landroid/webkit/WebChromeClient;

.field private final host:Landroid/app/Activity;

.method constructor <init>(Landroid/app/Activity;)V
    .locals 0
    invoke-direct {p0}, Landroid/webkit/WebChromeClient;-><init>()V
    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/DisplayClient;->host:Landroid/app/Activity;
    return-void
.end method

.method public onReceivedTitle(Landroid/webkit/WebView;Ljava/lang/String;)V
    .locals 3
    invoke-super {p0,p1,p2}, Landroid/webkit/WebChromeClient;->onReceivedTitle(Landroid/webkit/WebView;Ljava/lang/String;)V
    const-string v0, "FluxGrid - Title"
    invoke-virtual {v0,p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :checkMenu
    # SCREEN_ORIENTATION_PORTRAIT for the Start and Options screen only.
    const/4 v1, 0x1
    goto :choose
    :checkMenu
    const-string v0, "FluxGrid - Menu"
    invoke-virtual {v0,p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :checkWide
    const/16 v1, 0xa
    goto :choose
    :checkWide
    const-string v0, "FluxGrid - Play"
    invoke-virtual {v0,p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :done
    const/4 v1, 0x6
    :choose
    iget-object v0,p0,Lio/github/novabyteondot/fluxgrid/DisplayClient;->host:Landroid/app/Activity;
    invoke-virtual {v0}, Landroid/app/Activity;->getRequestedOrientation()I
    move-result v2
    if-eq v1, v2, :done
    invoke-virtual {v0,v1}, Landroid/app/Activity;->setRequestedOrientation(I)V
    :done
    return-void
.end method
