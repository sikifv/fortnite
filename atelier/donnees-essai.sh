#!/bin/bash
# ouvre les données d'essai (chiffrées : le dépôt est public). Usage : PHRASE='…' ./donnees-essai.sh
cd "$(dirname "$0")" && mkdir -p site && cat essais/donnees.tar.enc.* | openssl enc -d -aes-256-cbc -pbkdf2 -iter 300000 -pass env:PHRASE | tar xf - -C site && ls site/donnees site/*.replay
