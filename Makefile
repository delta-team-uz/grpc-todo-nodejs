CURRENT_DIR=$(shell pwd)


copy-proto-module: # for node.js services
	rm -rf ${CURRENT_DIR}/protos
	mkdir ${CURRENT_DIR}/protos
	cp -R todo_protos/ ${CURRENT_DIR}/protos