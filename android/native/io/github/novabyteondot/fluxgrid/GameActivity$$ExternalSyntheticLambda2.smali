.class public final synthetic Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda2;
.super Ljava/lang/Object;
.source "D8$$SyntheticClass"

# interfaces
.implements Landroid/webkit/ValueCallback;


# instance fields
.field public final synthetic f$0:Lio/github/novabyteondot/fluxgrid/GameActivity;


# direct methods
.method public synthetic constructor <init>(Lio/github/novabyteondot/fluxgrid/GameActivity;)V
    .registers 2

    .line 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda2;->f$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    return-void
.end method


# virtual methods
.method public final onReceiveValue(Ljava/lang/Object;)V
    .registers 3

    .line 0
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda2;->f$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    check-cast p1, Ljava/lang/String;

    invoke-virtual {v0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->lambda$onBackPressed$3$io-github-novabyteondot-fluxgrid-GameActivity(Ljava/lang/String;)V

    return-void
.end method
