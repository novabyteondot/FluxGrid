.class final Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;
.super Ljava/io/FilterInputStream;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/github/novabyteondot/fluxgrid/LocalGame;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Bounded"
.end annotation


# instance fields
.field left:J


# direct methods
.method constructor <init>(Ljava/io/InputStream;J)V
    .registers 4

    invoke-direct {p0, p1}, Ljava/io/FilterInputStream;-><init>(Ljava/io/InputStream;)V

    iput-wide p2, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    return-void
.end method


# virtual methods
.method public available()I
    .registers 5
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    iget-wide v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    iget-object v2, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->in:Ljava/io/InputStream;

    invoke-virtual {v2}, Ljava/io/InputStream;->available()I

    move-result v2

    int-to-long v2, v2

    invoke-static {v0, v1, v2, v3}, Ljava/lang/Math;->min(JJ)J

    move-result-wide v0

    long-to-int v0, v0

    return v0
.end method

.method public read()I
    .registers 6
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    iget-wide v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    const-wide/16 v2, 0x0

    cmp-long v0, v0, v2

    const/4 v1, -0x1

    if-gtz v0, :cond_a

    return v1

    :cond_a
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->in:Ljava/io/InputStream;

    invoke-virtual {v0}, Ljava/io/InputStream;->read()I

    move-result v0

    if-eq v0, v1, :cond_19

    iget-wide v1, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    const-wide/16 v3, 0x1

    sub-long/2addr v1, v3

    iput-wide v1, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    :cond_19
    return v0
.end method

.method public read([BII)I
    .registers 9
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    if-nez p3, :cond_4

    const/4 p1, 0x0

    return p1

    :cond_4
    iget-wide v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    const-wide/16 v2, 0x0

    cmp-long v0, v0, v2

    if-gtz v0, :cond_e

    const/4 p1, -0x1

    return p1

    :cond_e
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->in:Ljava/io/InputStream;

    iget-wide v1, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    int-to-long v3, p3

    invoke-static {v1, v2, v3, v4}, Ljava/lang/Math;->min(JJ)J

    move-result-wide v1

    long-to-int p3, v1

    invoke-virtual {v0, p1, p2, p3}, Ljava/io/InputStream;->read([BII)I

    move-result p1

    if-lez p1, :cond_24

    iget-wide p2, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    int-to-long v0, p1

    sub-long/2addr p2, v0

    iput-wide p2, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    :cond_24
    return p1
.end method

.method public skip(J)J
    .registers 6
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->in:Ljava/io/InputStream;

    iget-wide v1, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    invoke-static {v1, v2, p1, p2}, Ljava/lang/Math;->min(JJ)J

    move-result-wide p1

    invoke-virtual {v0, p1, p2}, Ljava/io/InputStream;->skip(J)J

    move-result-wide p1

    iget-wide v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    sub-long/2addr v0, p1

    iput-wide v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;->left:J

    return-wide p1
.end method
